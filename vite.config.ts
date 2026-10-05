import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

/*
 * THE BROWSER BUNDLE HOLDS NO SUPABASE KEY — NOT EVEN THE ANON ONE.
 *
 * The locations data lives in the inventory Supabase project, whose anon key
 * can read purchase costs (inventory repo, decision 0015). So this site gets
 * no key at all: the browser talks only to the functions in api/, which hold
 * the service_role key server-side.
 *
 * That rule is easy to break by accident and invisible when broken, so the
 * build enforces it twice:
 *
 *   1. Before building — refuse any VITE_ variable that names a secret. Vite
 *      copies every VITE_ variable into the bundle, so the *name* is the leak.
 *   2. After building — scan the output for the secret values, and for any
 *      Supabase URL, key or connection string shape, whatever it is called.
 *
 * Ported from the partner app's vite.config.js, which guards the same project.
 */

const SECRET_NAME = /SUPABASE|SERVICE_ROLE|SECRET|PRIVATE|DATABASE|ADMIN_PIN|PASSWORD/i

// Values worth searching the bundle for. Not ADMIN_PIN: an 8-digit PIN can
// turn up by chance in minified code and fail a good build. Its name is still
// refused in step 1, and nothing in src/ could read it anyway.
const SCANNED_VALUES = ['SUPABASE_SERVICE_ROLE_KEY', 'DATABASE_URL']

// Shapes that must never appear in anything shipped to a browser.
const FORBIDDEN_IN_BUNDLE = [
  { what: 'a Supabase project URL', re: /[a-z0-9]{20}\.supabase\.co/i },
  { what: 'a Supabase JWT key', re: /eyJhbGciOi[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]*cm9sZS/ },
  { what: 'a Supabase API key', re: /sb_(secret|publishable)_[A-Za-z0-9_-]{10,}/ },
  { what: 'a Postgres connection string', re: /postgres(ql)?:\/\/[^\s'"`]+@/i },
]

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const file = join(dir, name)
    return statSync(file).isDirectory() ? walk(file) : [file]
  })
}

function noSecretsInBundle(env: Record<string, string>): Plugin {
  const secretValues = SCANNED_VALUES.map((name) => [name, env[name]] as const).filter(
    ([, value]) => value && value.length >= 8
  )

  return {
    name: 'no-secrets-in-bundle',
    apply: 'build',
    configResolved() {
      const leaking = Object.keys(env).filter((name) => name.startsWith('VITE_') && SECRET_NAME.test(name))
      if (leaking.length) {
        throw new Error(
          `Refusing to build: ${leaking.join(', ')} would be copied into the browser bundle. ` +
            'Remove the VITE_ prefix — secrets are read by api/ only. See .env.example.'
        )
      }
    },
    closeBundle() {
      const problems: string[] = []
      for (const file of walk('dist')) {
        if (!/\.(js|html|css|json|map|txt)$/.test(file)) continue
        const text = readFileSync(file, 'utf8')
        for (const { what, re } of FORBIDDEN_IN_BUNDLE) {
          if (re.test(text)) problems.push(`${file}: contains ${what}`)
        }
        for (const [name, value] of secretValues) {
          if (text.includes(value)) problems.push(`${file}: contains the value of ${name}`)
        }
      }
      if (problems.length) {
        throw new Error('Refusing to ship — secrets found in the browser bundle:\n  ' + problems.join('\n  '))
      }
    },
  }
}

/*
 * `npm run dev` serves api/ too, so the admin panel works locally without the
 * Vercel CLI. It adds what Vercel adds and nothing more — res.status,
 * res.json, req.query, a JSON-parsed req.body — and applies the /api
 * rewrites from vercel.json. Production does not use this: Vercel runs api/.
 */

type ApiRequest = IncomingMessage & { query?: Record<string, string>; body?: unknown }
type ApiResponse = ServerResponse & {
  status?: (code: number) => ApiResponse
  json?: (body: unknown) => ApiResponse
}

// The rewrites in vercel.json that target /api. Only the `:name*` form is supported.
function readApiRewrites() {
  const { rewrites = [] } = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
    rewrites?: { source: string; destination: string }[]
  }
  return rewrites
    .filter(({ source }) => source.startsWith('/api/'))
    .map(({ source, destination }) => {
      const names: string[] = []
      const pattern = source.replace(/:(\w+)\*/g, (_, name: string) => {
        names.push(name)
        return '(.*)'
      })
      return { re: new RegExp(`^${pattern}$`), names, destination }
    })
}

function applyRewrite(url: URL, rewrites: ReturnType<typeof readApiRewrites>) {
  for (const { re, names, destination } of rewrites) {
    const match = re.exec(url.pathname)
    if (!match) continue
    let target = destination
    names.forEach((name, i) => {
      target = target.replace(`:${name}*`, match[i + 1])
    })
    const rewritten = new URL(target, 'http://localhost')
    for (const [key, value] of url.searchParams) rewritten.searchParams.append(key, value)
    return rewritten
  }
  return url
}

// Like Vercel: a JSON body arrives parsed, anything else as a string.
async function readBody(req: IncomingMessage) {
  if (req.method === 'GET' || req.method === 'HEAD') return undefined
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(chunk as Buffer)
  const text = Buffer.concat(chunks).toString('utf8')
  if (!text) return undefined
  if ((req.headers['content-type'] || '').includes('application/json')) {
    try {
      return JSON.parse(text)
    } catch {
      return text
    }
  }
  return text
}

function localApi(env: Record<string, string>): Plugin {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      for (const [name, value] of Object.entries(env)) {
        if (!name.startsWith('VITE_') && process.env[name] === undefined) process.env[name] = value
      }
      const apiRewrites = readApiRewrites()
      server.middlewares.use(async (rawReq, rawRes, next) => {
        const req = rawReq as ApiRequest
        const res = rawRes as ApiResponse
        let url = new URL(req.url ?? '/', 'http://localhost')
        if (!url.pathname.startsWith('/api/')) return next()
        url = applyRewrite(url, apiRewrites)
        const route = url.pathname.replace(/\/$/, '')
        // Mirror Vercel: nothing under api/ whose name starts with _ is a route.
        if (route.split('/').some((part) => part.startsWith('_'))) {
          res.statusCode = 404
          return res.end(JSON.stringify({ error: 'Not found' }))
        }
        try {
          const mod = await server.ssrLoadModule(`${route}.js`)
          req.query = Object.fromEntries(url.searchParams)
          req.body = await readBody(req)
          res.status = (code) => {
            res.statusCode = code
            return res
          }
          res.json = (body) => {
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify(body))
            return res
          }
          await mod.default(req, res)
        } catch (err) {
          if (/Failed to load url|does not exist/i.test(String((err as Error)?.message))) {
            res.statusCode = 404
            return res.end(JSON.stringify({ error: 'Not found' }))
          }
          next(err)
        }
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), noSecretsInBundle(env), localApi(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@/design-system': path.resolve(__dirname, './design-system'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Keep React in its own long-lived chunk so a content change does not
          // force everyone to re-download the framework. Leaflet is split out
          // because only the store locator needs it, and that section is lazy.
          manualChunks: {
            react: ['react', 'react-dom'],
            leaflet: ['leaflet', 'react-leaflet'],
          },
        },
      },
    },
  }
})

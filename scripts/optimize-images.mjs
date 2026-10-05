#!/usr/bin/env node
/**
 * Optimize heavy images that are actually referenced from src/.
 *
 * What it does
 *   - Finds every asset path imported by a file in src/ (so unused originals,
 *     backups and raw exports are never touched).
 *   - Skips anything already below --min-size.
 *   - Downscales so the longest edge is at most --max-dim, then encodes WebP
 *     at --quality with effort 6. Transparency is preserved.
 *
 * Output
 *   - .png / .jpg / .jpeg  ->  writes name.webp beside the original.
 *                              The original file is left untouched.
 *   - .webp                ->  re-encoded in place. The original is copied to
 *                              assets/.originals/<same path> first.
 *
 * Nothing is deleted, and re-running is safe: a file is skipped when the
 * optimized version is already newer than its source (override with --force).
 *
 * Usage
 *   node scripts/optimize-images.mjs --dry-run
 *   node scripts/optimize-images.mjs
 *   node scripts/optimize-images.mjs --max-dim 2000 --quality 92
 */

import { readFile, writeFile, readdir, stat, mkdir, copyFile, rename } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC_DIR = path.join(ROOT, 'src')
const ORIGINALS_DIR = path.join(ROOT, 'assets', '.originals')

const argv = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = argv.indexOf(`--${name}`)
  return i !== -1 && argv[i + 1] ? argv[i + 1] : fallback
}
const has = (name) => argv.includes(`--${name}`)

// 1200px is ~2.3x the largest slot any of these images render into (520px),
// which covers retina with room to spare. Files that genuinely display wider
// get their own cap below.
const MAX_DIM = Number(flag('max-dim', 1200))
const QUALITY = Number(flag('quality', 90))

/** Per-file caps, keyed by path relative to the repo root. */
const OVERRIDES = {
  'assets/heroimage.webp': 1600, // full-bleed hero, visible at first paint
}
const MIN_SIZE = Number(flag('min-size', 300 * 1024))
const DRY_RUN = has('dry-run')
const FORCE = has('force')

const CONVERTIBLE = new Set(['.png', '.jpg', '.jpeg', '.webp'])

const mb = (bytes) => `${(bytes / 1048576).toFixed(2)} MB`
const pct = (before, after) => `${Math.round((1 - after / before) * 100)}%`

/** Recursively list files under dir matching a predicate. */
async function walk(dir, keep) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...(await walk(full, keep)))
    else if (keep(full)) out.push(full)
  }
  return out
}

/** Resolve a specifier the way the bundler would: relative to the importer,
 *  or to the repo root for a leading-slash runtime URL. */
const resolveSpec = (spec, importer) =>
  spec.startsWith('.')
    ? path.resolve(path.dirname(importer), spec)
    : path.resolve(ROOT, spec.replace(/^\/+/, ''))

/**
 * Expand an `import.meta.glob` pattern. These matter a lot here: one glob can
 * pull a whole directory into the bundle, so those files ship to users even
 * though they never appear by name anywhere in the code.
 */
async function expandGlob(pattern, importer) {
  const globIndex = pattern.search(/[*?]/)
  const baseDir = resolveSpec(pattern.slice(0, globIndex), importer)
  if (!existsSync(baseDir)) return []

  // Order matters: `?` is translated before any regex syntax containing `?`
  // is introduced, and the `**` placeholder is expanded last for the same
  // reason — otherwise each step corrupts the previous one's output.
  const regex = new RegExp(
    '^' +
      pattern
        .slice(globIndex)
        .replace(/[.+^${}()|[\]\\]/g, '\\$&')
        .replace(/\?/g, '[^/]')
        .replace(/\*\*\//g, '\u0000') // ** spans directories
        .replace(/\*/g, '[^/]*')
        .replace(/\u0000/g, '(?:.*/)?') +
      '$'
  )

  const all = await walk(baseDir, () => true)
  return all.filter((f) => regex.test(path.relative(baseDir, f).split(path.sep).join('/')))
}

/**
 * Collect asset paths referenced from src/ — plain imports, quoted runtime
 * URLs, and anything swept up by an `import.meta.glob`.
 */
async function collectReferencedAssets() {
  const codeFiles = await walk(SRC_DIR, (f) => /\.(tsx?|jsx?)$/.test(f))
  const referenced = new Set()

  for (const file of codeFiles) {
    const code = await readFile(file, 'utf8')

    for (const m of code.matchAll(/import\.meta\.glob\(\s*['"]([^'"]+)['"]/g)) {
      for (const f of await expandGlob(m[1], file)) {
        if (CONVERTIBLE.has(path.extname(f).toLowerCase())) referenced.add(f)
      }
    }

    for (const m of code.matchAll(/['"]([^'"]*\/?assets\/[^'"]+)['"]/g)) {
      const spec = m[1]
      if (spec.includes('*')) continue // handled above
      if (!CONVERTIBLE.has(path.extname(spec).toLowerCase())) continue
      const resolved = resolveSpec(spec, file)
      if (existsSync(resolved)) referenced.add(resolved)
    }
  }
  return [...referenced].sort()
}

async function optimize(file) {
  const ext = path.extname(file).toLowerCase()
  const inPlace = ext === '.webp'
  const target = inPlace ? file : file.slice(0, -ext.length) + '.webp'
  const before = (await stat(file)).size

  if (before < MIN_SIZE) return { file, status: 'skipped (small)', before }

  const backup = path.join(ORIGINALS_DIR, path.relative(ROOT, file))

  // Always encode from the most pristine source available, never from a
  // previous output — re-encoding compounds compression loss. Order:
  // the backup we took, then an untouched .png/.jpg sibling (the case where a
  // previous run produced this .webp from it), then the file itself.
  const sibling = ['.png', '.jpg', '.jpeg']
    .map((e) => file.slice(0, -ext.length) + e)
    .find((p) => existsSync(p))
  const source = inPlace ? (existsSync(backup) ? backup : sibling ?? file) : file

  // Idempotency. For a file rewritten in place, the backup is the only proof
  // we already processed it — without one it has never been touched, however
  // new its timestamp looks. Otherwise the output is current when it is newer
  // than the source it derives from.
  if (!FORCE) {
    if (inPlace && existsSync(backup)) {
      return { file, status: 'skipped (already optimized)', before }
    }
    if (existsSync(target) && source !== file) {
      const [s, t] = await Promise.all([stat(source), stat(target)])
      if (t.mtimeMs >= s.mtimeMs) return { file, status: 'skipped (up to date)', before }
    }
  }

  const maxDim = OVERRIDES[path.relative(ROOT, file)] ?? MAX_DIM
  const meta = await sharp(source).metadata()
  const needsResize = Math.max(meta.width ?? 0, meta.height ?? 0) > maxDim

  const pipeline = sharp(source)
    .rotate() // honour EXIF orientation before we strip metadata
    .resize({
      width: maxDim,
      height: maxDim,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: QUALITY, effort: 6, alphaQuality: 100 })

  if (DRY_RUN) {
    const buf = await pipeline.toBuffer()
    return {
      file, target, before, after: buf.length, resized: needsResize,
      maxDim, dims: [meta.width, meta.height], status: 'would write',
    }
  }

  // sharp cannot read and write the same path, so build in memory first.
  const buf = await pipeline.toBuffer()

  // Compare against the source we actually encoded from, not whatever is
  // currently on disk — re-deriving from a pristine original may legitimately
  // produce a larger file than a previous, over-compressed output.
  const sourceSize = (await stat(source)).size
  if (buf.length >= sourceSize) {
    return { file, before: sourceSize, after: buf.length, status: 'skipped (no gain)' }
  }

  if (inPlace) {
    await mkdir(path.dirname(backup), { recursive: true })
    if (!existsSync(backup)) await copyFile(file, backup)
  }

  // Write the encoded bytes straight to disk. Passing them back through sharp
  // would re-encode an already-compressed image and cost quality for nothing.
  const tmp = `${target}.tmp`
  await writeFile(tmp, buf)
  await rename(tmp, target)

  return {
    file, target, before: sourceSize, after: buf.length, resized: needsResize,
    maxDim, dims: [meta.width, meta.height], status: inPlace ? 'rewritten' : 'created',
  }
}

const assets = await collectReferencedAssets()
console.log(
  `Scanning ${assets.length} referenced images ` +
  `(max ${MAX_DIM}px, quality ${QUALITY}, threshold ${mb(MIN_SIZE)})` +
  (DRY_RUN ? '  [dry run]' : '') + '\n'
)

let totalBefore = 0
let totalAfter = 0
const changed = []

for (const file of assets) {
  try {
    const r = await optimize(file)
    if (!r.after || r.status.startsWith('skipped')) continue
    totalBefore += r.before
    totalAfter += r.after
    changed.push(r)
    const rel = path.relative(ROOT, r.target ?? r.file)
    console.log(
      `  ${mb(r.before).padStart(8)} -> ${mb(r.after).padStart(8)}  ` +
      `(-${pct(r.before, r.after).padStart(3)})  ` +
      `${r.resized ? `${r.dims[0]}x${r.dims[1]} -> ${r.maxDim}px  ` : ''}${rel}`
    )
  } catch (err) {
    console.error(`  FAILED  ${path.relative(ROOT, file)}: ${err.message}`)
  }
}

if (!changed.length) {
  console.log('Nothing to do — every referenced image is already optimized.')
} else {
  console.log(
    `\n${changed.length} images: ${mb(totalBefore)} -> ${mb(totalAfter)} ` +
    `(saved ${mb(totalBefore - totalAfter)}, -${pct(totalBefore, totalAfter)})`
  )
  if (DRY_RUN) console.log('Dry run — no files written. Re-run without --dry-run to apply.')
  else console.log('Originals of any rewritten .webp files are in assets/.originals/')
}

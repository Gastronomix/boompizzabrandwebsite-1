import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// /admin is its own app in its own chunk: visitors never download it, and it
// skips the site's loading screen and sections. The server guards every
// admin request; this only picks what to draw.
const AdminApp = lazy(() => import('./admin/AdminApp.tsx'))
const isAdmin = /^\/admin(\/|$)/.test(window.location.pathname)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isAdmin ? (
      <Suspense fallback={null}>
        <AdminApp />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>,
)

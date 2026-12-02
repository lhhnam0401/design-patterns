import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createI18n } from './i18n'
import { langFromPath } from './seo/lang'

const container = document.getElementById('root')!
const { pathname } = window.location
const app = (
  <StrictMode>
    <App i18n={createI18n(langFromPath(pathname))} />
  </StrictMode>
)

// Prerendered pages carry the path they were built for. Anything else (the 404 page, or a URL the
// host answered with another page) is rendered from scratch instead of hydrated.
if (container.dataset.path === pathname) hydrateRoot(container, app)
else createRoot(container).render(app)

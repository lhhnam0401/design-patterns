/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The public origin of the site, e.g. `https://example.com`. Required for production builds. */
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

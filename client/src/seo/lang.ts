import { createContext, useContext } from 'react'

/** The two languages of the archive. Vietnamese lives at `/`, English under `/en`. */
export type Lang = 'en' | 'vi'

export const LANGS: readonly Lang[] = ['vi', 'en']

/** The language served at the root, without a prefix; also the `x-default` for search engines. */
export const DEFAULT_LANG: Lang = 'vi'

/** The other language, served under its own prefix. */
const PREFIXED_LANG: Lang = 'en'
const PREFIX = '/en'

export const isLang = (value: unknown): value is Lang => value === 'en' || value === 'vi'

/** The language a full URL path is written in. */
export function langFromPath(pathname: string): Lang {
  return pathname === PREFIX || pathname.startsWith(`${PREFIX}/`) ? PREFIXED_LANG : DEFAULT_LANG
}

/** The router path inside a language, e.g. `/en/system-design` → `/system-design`. */
export function stripLang(pathname: string): string {
  if (langFromPath(pathname) === DEFAULT_LANG) return pathname
  return pathname.slice(PREFIX.length) || '/'
}

/** The full URL path of a router path in a language, e.g. `/system-design` → `/en/system-design`. */
export function localizedPath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return path
  return path === '/' ? PREFIX : `${PREFIX}${path}`
}

/** The router basename for a language; the default language has none. */
export const basenameFor = (lang: Lang): string | undefined => (lang === DEFAULT_LANG ? undefined : PREFIX)

export interface LangSwitch {
  /** Moves the whole app to `lang`, at the full URL path `href`. */
  switchLang: (lang: Lang, href: string) => void
}

/** Provided by the client app; absent on the server and in isolated component tests. */
export const LangSwitchContext = createContext<LangSwitch | null>(null)

export const useLangSwitch = () => useContext(LangSwitchContext)

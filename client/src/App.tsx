import { useCallback, useEffect, useMemo, useState } from 'react'
import type { i18n as I18n } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { BrowserRouter } from 'react-router-dom'
import AppTree from './AppTree'
import { basenameFor, langFromPath, LangSwitchContext, type Lang } from './seo/lang'

/**
 * The browser app. The language comes from the URL, and each language has its own router basename,
 * so every in-app link stays inside the language it was rendered in. Switching language remounts the
 * router on the other basename.
 */
export default function App({ i18n }: { i18n: I18n }) {
  const [lang, setLang] = useState<Lang>(() => langFromPath(window.location.pathname))

  const enter = useCallback((next: Lang) => {
    if (i18n.language !== next) void i18n.changeLanguage(next)
    setLang(next)
  }, [i18n])

  useEffect(() => {
    const onPopState = () => enter(langFromPath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [enter])

  const langSwitch = useMemo(() => ({
    switchLang: (next: Lang, href: string) => {
      window.history.pushState(null, '', href)
      enter(next)
    },
  }), [enter])

  return (
    <I18nextProvider i18n={i18n}>
      <LangSwitchContext value={langSwitch}>
        <BrowserRouter key={lang} basename={basenameFor(lang)}>
          <AppTree />
        </BrowserRouter>
      </LangSwitchContext>
    </I18nextProvider>
  )
}

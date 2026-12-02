import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import type { Lang } from './lang'
import { headTags, pageMeta } from './pageMeta'

/**
 * Keeps the document head in step with the page after client-side navigation: the same tags the
 * prerenderer wrote, from the same `pageMeta`. Only elements marked `data-seo` are replaced.
 */
export function useDocumentHead() {
  const { pathname } = useLocation()
  const { i18n } = useTranslation()
  const lang: Lang = i18n.language === 'vi' ? 'vi' : 'en'

  useEffect(() => {
    const meta = pageMeta(pathname, lang)
    document.title = meta.title
    document.documentElement.lang = lang
    document.head.querySelectorAll('[data-seo]').forEach(element => element.remove())
    for (const { tag, attrs, text } of headTags(meta)) {
      const element = document.createElement(tag)
      element.setAttribute('data-seo', '')
      for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value)
      if (text) element.textContent = text
      document.head.append(element)
    }
  }, [pathname, lang])
}

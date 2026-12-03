import { Component, Suspense, use, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { TopicArticleData, TopicCollection } from '../../data/collections'
import { PlateExplorer } from '../../scenes/explorer/SceneExplorer'
import { H, W } from '../../scenes/print/layout'
import { plateSubject } from './plateSubject'
import type { Lang } from '../../scenes/types'

interface Props {
  collection: TopicCollection
  slug: string
  article: TopicArticleData
  lang: Lang
}

function LoadedPlate({ collection, slug, article, lang }: Props) {
  const definition = use(collection.plates.load(slug))
  return <PlateExplorer definition={definition} subject={plateSubject(article)} lang={lang} />
}

/** Paper of the plate's size while its chunk loads, so the text below does not jump. */
function PlateSkeleton() {
  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-line bg-scene-paper" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden="true">
      <div className="h-full w-full animate-pulse bg-surface-shift opacity-40" />
    </div>
  )
}

/** Keeps the article readable if the plate's chunk fails to load, with a way to try again. */
class PlateBoundary extends Component<{ children: ReactNode; fallback: (retry: () => void) => ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  retry = () => this.setState({ failed: false })

  render() {
    return this.state.failed ? this.props.fallback(this.retry) : this.props.children
  }
}

function PlateLoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4 border-l-2 border-accent bg-surface px-5 py-4" role="alert">
      <p className="text-sm text-ink">{t('topic.scene.load_error')}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex min-h-11 items-center border border-ink px-4 text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-surface"
      >
        {t('topic.article.retry')}
      </button>
    </div>
  )
}

/**
 * The Đông Hồ plate for a topic's Vietnamese example, annotated against the article's diagram.
 * Plates are optional: without one, the example is told in words only.
 */
export default function TopicScene(props: Props) {
  if (!props.collection.plates.has(props.slug)) return null
  return (
    <PlateBoundary key={props.slug} fallback={retry => <PlateLoadError onRetry={retry} />}>
      <Suspense fallback={<PlateSkeleton />}>
        <LoadedPlate {...props} />
      </Suspense>
    </PlateBoundary>
  )
}

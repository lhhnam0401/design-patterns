import { Component, Suspense, use, useMemo, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PlateExplorer } from '../../scenes/explorer/SceneExplorer'
import { architectureSubject } from '../../scenes/explorer/subject'
import { H, W } from '../../scenes/print/layout'
import { hasTopicPlate, loadTopicPlate } from '../../scenes/topicPlates'
import type { Lang } from '../../scenes/types'
import type { ArchitectureDiagram } from '../../types/systemDesign'

interface Props {
  slug: string
  diagram: ArchitectureDiagram
  lang: Lang
}

function LoadedPlate({ slug, diagram, lang }: Props) {
  const definition = use(loadTopicPlate(slug))
  const subject = useMemo(() => architectureSubject(diagram), [diagram])
  return <PlateExplorer definition={definition} subject={subject} lang={lang} />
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
      <p className="text-sm text-ink">{t('system_design.scene.load_error')}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex min-h-11 items-center border border-ink px-4 text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-surface"
      >
        {t('system_design.article.retry')}
      </button>
    </div>
  )
}

/** The Đông Hồ plate for a topic's Vietnamese example, annotated against the article's architecture diagram. */
export default function TopicScene({ slug, diagram, lang }: Props) {
  if (!hasTopicPlate(slug)) return null
  return (
    <PlateBoundary key={slug} fallback={retry => <PlateLoadError onRetry={retry} />}>
      <Suspense fallback={<PlateSkeleton />}>
        <LoadedPlate slug={slug} diagram={diagram} lang={lang} />
      </Suspense>
    </PlateBoundary>
  )
}

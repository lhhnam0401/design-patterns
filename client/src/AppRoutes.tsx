import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import PageLoader from './components/PageLoader'
import { getPattern } from './data'
import type { CollectionId } from './types/collection'
import { categoryPath, patternPath } from './utils/routes'
import { isCategory } from './utils/presentation'

const Home = lazy(() => import('./pages/Home'))
const DesignPatternsHome = lazy(() => import('./pages/DesignPatternsHome'))
const CategoryPage = lazy(() => import('./pages/CategoryPage'))
const PatternDetail = lazy(() => import('./pages/PatternDetail'))
const CollectionHome = lazy(() => import('./pages/CollectionHome'))
const CollectionGroupPage = lazy(() => import('./pages/CollectionGroupPage'))
const CollectionTopicPage = lazy(() => import('./pages/CollectionTopicPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** `/category/:category` from before the archive had two collections. */
function LegacyCategory() {
  const { category } = useParams<{ category: string }>()
  return isCategory(category) ? <Navigate to={categoryPath(category)} replace /> : <NotFound />
}

/** `/pattern/:slug` from before the archive had two collections. */
function LegacyPattern() {
  const { slug } = useParams<{ slug: string }>()
  const pattern = getPattern(slug ?? '')
  return pattern ? <Navigate to={patternPath(pattern)} replace /> : <NotFound />
}

/** Collections of grouped topics share their three pages; Design Patterns has its own. */
const TOPIC_COLLECTIONS: CollectionId[] = ['design-principles', 'software-architecture', 'system-design']

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design-patterns" element={<DesignPatternsHome />} />
        <Route path="/design-patterns/:category" element={<CategoryPage />} />
        <Route path="/design-patterns/:category/:slug" element={<PatternDetail />} />
        {TOPIC_COLLECTIONS.flatMap(id => [
          <Route key={id} path={`/${id}`} element={<CollectionHome id={id} />} />,
          <Route key={`${id}/group`} path={`/${id}/:group`} element={<CollectionGroupPage key={id} id={id} />} />,
          <Route key={`${id}/topic`} path={`/${id}/:group/:slug`} element={<CollectionTopicPage key={id} id={id} />} />,
        ])}
        <Route path="/category/:category" element={<LegacyCategory />} />
        <Route path="/pattern/:slug" element={<LegacyPattern />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import PageLoader from './components/PageLoader'
import { getPattern } from './data'
import { categoryPath, patternPath } from './utils/routes'
import { isCategory } from './utils/presentation'

const Home = lazy(() => import('./pages/Home'))
const DesignPatternsHome = lazy(() => import('./pages/DesignPatternsHome'))
const CategoryPage = lazy(() => import('./pages/CategoryPage'))
const PatternDetail = lazy(() => import('./pages/PatternDetail'))
const SystemDesignHome = lazy(() => import('./pages/SystemDesignHome'))
const SystemDesignGroupPage = lazy(() => import('./pages/SystemDesignGroupPage'))
const SystemDesignTopicPage = lazy(() => import('./pages/SystemDesignTopicPage'))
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

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design-patterns" element={<DesignPatternsHome />} />
        <Route path="/design-patterns/:category" element={<CategoryPage />} />
        <Route path="/design-patterns/:category/:slug" element={<PatternDetail />} />
        <Route path="/system-design" element={<SystemDesignHome />} />
        <Route path="/system-design/:group" element={<SystemDesignGroupPage />} />
        <Route path="/system-design/:group/:slug" element={<SystemDesignTopicPage />} />
        <Route path="/category/:category" element={<LegacyCategory />} />
        <Route path="/pattern/:slug" element={<LegacyPattern />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

import AppRoutes from './AppRoutes'
import SiteShell from './components/SiteShell'

/** Everything inside the router: the same tree in the browser and in the prerenderer. */
export default function AppTree() {
  return (
    <SiteShell>
      <AppRoutes />
    </SiteShell>
  )
}

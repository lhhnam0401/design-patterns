import { BrowserRouter } from 'react-router-dom'
import './i18n'
import AppRoutes from './AppRoutes'
import SiteShell from './components/SiteShell'

export default function App() {
  return (
    <BrowserRouter>
      <SiteShell>
        <AppRoutes />
      </SiteShell>
    </BrowserRouter>
  )
}

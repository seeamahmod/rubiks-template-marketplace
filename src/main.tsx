import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Layout, RouteError } from './components/Layout'
import Home from './pages/Home'
import './index.css'

// Home ships in the main bundle for the fastest first paint; every other page is code-split.
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home /> },
      { path: 'webflow', lazy: page(() => import('./pages/CategoryPage').then((m) => ({ default: m.WebflowPage }))) },
      { path: 'framer', lazy: page(() => import('./pages/CategoryPage').then((m) => ({ default: m.FramerPage }))) },
      { path: 'figma', lazy: page(() => import('./pages/CategoryPage').then((m) => ({ default: m.FigmaPage }))) },
      { path: 'templates', lazy: page(() => import('./pages/AllTemplates')) },
      { path: 'templates/:slug', lazy: page(() => import('./pages/TemplateDetail')) },
      { path: 'templates/:slug/preview', lazy: page(() => import('./pages/TemplatePreview')) },
      { path: 'checkout', lazy: page(() => import('./pages/Checkout')) },
      { path: 'pricing', lazy: page(() => import('./pages/Pricing')) },
      { path: 'contact', lazy: page(() => import('./pages/Contact')) },
      { path: 'help', lazy: page(() => import('./pages/Help')) },
      { path: 'submit', lazy: page(() => import('./pages/SubmitTemplate')) },
      { path: 'report', lazy: page(() => import('./pages/ReportTemplate')) },
      { path: 'license', lazy: page(() => import('./pages/Legal').then((m) => ({ default: m.LicensePage }))) },
      { path: 'refund-policy', lazy: page(() => import('./pages/Legal').then((m) => ({ default: m.RefundPage }))) },
      { path: 'privacy', lazy: page(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPage }))) },
      { path: 'terms', lazy: page(() => import('./pages/Legal').then((m) => ({ default: m.TermsPage }))) },
      { path: '*', lazy: page(() => import('./pages/NotFound')) },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

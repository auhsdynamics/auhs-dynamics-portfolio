import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SiteProvider } from './lib/site'
import Home from './pages/Home'
import { BlogList, BlogPost } from './pages/Blog'

const Admin = lazy(() => import('./admin/AdminApp'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={<div className="p-10 text-slate-400">Loading…</div>}><Admin /></Suspense>} />
        <Route path="/*" element={
          <SiteProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </SiteProvider>
        } />
      </Routes>
    </BrowserRouter>
  )
}

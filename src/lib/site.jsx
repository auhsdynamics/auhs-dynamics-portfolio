import { createContext, useContext, useEffect, useState } from 'react'
import { store } from './store'
import { SERVICES, PROJECTS, SKILLS } from '../data'
import { DEFAULT_SITE, DEFAULT_CONTENT } from './seed'

const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999)
const Ctx = createContext(null)
export const useSite = () => useContext(Ctx)

const FALLBACK = {
  site: DEFAULT_SITE, content: DEFAULT_CONTENT,
  services: SERVICES.map((s, i) => ({ ...s, id: 's' + i, order: i })),
  projects: [], skills: Object.entries(SKILLS).map(([name, items], i) => ({ id: 'k' + i, name, items, order: i })),
  testimonials: [], posts: [], loading: false, live: false,
}
void PROJECTS

async function load() {
  const site = await store.get('settings', 'site')
  if (!site) return FALLBACK // database not set up yet: show starter content
  const [content, services, projects, skills, testimonials, posts] = await Promise.all([
    store.get('settings', 'content'),
    store.list('services', { publishedOnly: true }),
    store.list('projects', { publishedOnly: true }),
    store.list('skillGroups', { publishedOnly: true }),
    store.list('testimonials', { publishedOnly: true }),
    store.list('posts', { publishedOnly: true }),
  ])
  return {
    site: { ...DEFAULT_SITE, ...site }, content: { ...DEFAULT_CONTENT, ...(content || {}) },
    services: services.sort(byOrder), projects: projects.sort(byOrder), skills: skills.sort(byOrder),
    testimonials: testimonials.sort(byOrder), posts: posts.sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0)),
    loading: false, live: true,
  }
}

export function SiteProvider({ children }) {
  const [data, setData] = useState({ ...FALLBACK, loading: true })
  useEffect(() => {
    let on = true
    load().then((d) => on && setData(d)).catch((e) => { console.warn('Using starter content:', e.message); on && setData(FALLBACK) })
    return () => { on = false }
  }, [])
  useEffect(() => { if (data.content.seoTitle) document.title = data.content.seoTitle }, [data.content.seoTitle])
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
}

// ---- lightweight analytics (one count per visitor session) ----
const day = () => new Date().toISOString().slice(0, 10)
export function trackView() {
  try { if (sessionStorage.getItem('auhs_v')) return; sessionStorage.setItem('auhs_v', '1') } catch { /* ignore */ }
  store.bump('stats', day(), 'views').catch(() => {})
}
export function trackClick(id) {
  try { const k = 'auhs_c_' + id; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1') } catch { /* ignore */ }
  store.bump('clicks', id, 'count').catch(() => {})
}
export const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

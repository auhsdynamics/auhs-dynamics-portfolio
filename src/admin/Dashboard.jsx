import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Inbox, FolderKanban, FileText, Eye, Sparkles } from 'lucide-react'
import { store } from '../lib/store'
import { seedAll } from '../lib/seed'
import { useAdmin, PageHeader, Badge, fmtDate, btn } from './ui'

const lastDays = (n) => Array.from({ length: n }, (_, i) => new Date(Date.now() - (n - 1 - i) * 864e5).toISOString().slice(0, 10))

export default function Dashboard() {
  const { toast, log } = useAdmin()
  const [d, setD] = useState(null)
  const [needSeed, setNeedSeed] = useState(false)
  const load = async () => {
    const [site, inq, projects, posts, stats, clicks] = await Promise.all([store.get('settings', 'site'), store.list('inquiries'), store.list('projects'), store.list('posts'), store.list('stats'), store.list('clicks')])
    setNeedSeed(!site)
    setD({ inq: inq.sort((a, b) => b.createdAt - a.createdAt), projects, posts, stats, clicks })
  }
  useEffect(() => { load().catch((e) => toast(e.message, true)) }, []) // eslint-disable-line
  const seed = async () => { await seedAll(store); log('Loaded starter content', ''); toast('Starter content loaded'); load() }
  if (!d) return <p className="text-slate-400">Loading…</p>
  const days = lastDays(14), views = Object.fromEntries(d.stats.map((s) => [s.id, s.views || 0]))
  const series = days.map((k) => views[k] || 0), max = Math.max(1, ...series), total = series.reduce((a, b) => a + b, 0)
  const topClicks = d.clicks.map((c) => ({ ...c, title: d.projects.find((p) => p.id === c.id)?.title })).filter((c) => c.title).sort((a, b) => b.count - a.count).slice(0, 5)
  const cards = [
    [Inbox, 'New inquiries', d.inq.filter((i) => i.status === 'new').length, '/admin/inquiries'],
    [FolderKanban, 'Published projects', d.projects.filter((p) => p.published).length, '/admin/projects'],
    [FileText, 'Published posts', d.posts.filter((p) => p.published).length, '/admin/posts'],
    [Eye, 'Visits (14 days)', total, null],
  ]
  return (
    <>
      <PageHeader title="Dashboard" sub="Overview of your website." />
      {needSeed && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-5">
          <div><p className="flex items-center gap-2 font-semibold text-white"><Sparkles size={18} className="text-gold" /> Set up your website content</p><p className="mt-1 text-sm text-slate-300">Your database is empty. Load starter content (services, skills, texts) and then edit everything from here. Sample projects are created as drafts.</p></div>
          <button className={btn.gold} onClick={seed}>Load starter content</button>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([I, l, v, to]) => {
          const inner = <><I className="text-gold" size={20} /><p className="mt-4 text-3xl font-semibold text-white">{v}</p><p className="text-sm text-slate-400">{l}</p></>
          return to ? <Link key={l} to={to} className="rounded-2xl border border-white/10 bg-navy-900/60 p-5 transition hover:border-gold/50">{inner}</Link> : <div key={l} className="rounded-2xl border border-white/10 bg-navy-900/60 p-5">{inner}</div>
        })}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-white/10 bg-navy-900/60 p-5">
          <h2 className="font-semibold text-white">Visits, last 14 days</h2>
          <svg viewBox="0 0 420 140" className="mt-4 w-full" role="img" aria-label="Visits per day">
            {series.map((v, i) => { const h = (v / max) * 100; return <g key={i}><rect x={i * 30 + 4} y={118 - h} width="20" height={Math.max(h, 2)} rx="3" fill={i === 13 ? '#f6da96' : '#d4af5f'} opacity={v ? 1 : 0.25} /><title>{days[i]}: {v}</title></g> })}
            <text x="4" y="136" fontSize="9" fill="#64748b">{days[0].slice(5)}</text><text x="416" y="136" fontSize="9" fill="#64748b" textAnchor="end">today</text>
          </svg>
          {topClicks.length > 0 && <div className="mt-4 border-t border-white/10 pt-4"><p className="mb-2 text-sm font-medium text-slate-300">Most clicked projects</p>{topClicks.map((c) => <div key={c.id} className="flex justify-between py-1 text-sm text-slate-400"><span>{c.title}</span><span className="text-white">{c.count}</span></div>)}</div>}
        </section>
        <section className="rounded-2xl border border-white/10 bg-navy-900/60 p-5">
          <div className="flex items-center justify-between"><h2 className="font-semibold text-white">Latest inquiries</h2><Link to="/admin/inquiries" className="text-sm text-gold-light">View all</Link></div>
          {d.inq.length === 0 ? <p className="mt-4 text-sm text-slate-400">No inquiries yet.</p> : <ul className="mt-3 divide-y divide-white/10">{d.inq.slice(0, 5).map((i) => (
            <li key={i.id} className="py-3"><div className="flex items-center justify-between gap-2"><p className="truncate font-medium text-white">{i.name}</p>{i.status === 'new' && <Badge tone="gold">New</Badge>}</div><p className="truncate text-sm text-slate-400">{i.message}</p><p className="mt-1 text-xs text-slate-500">{fmtDate(i.createdAt)}</p></li>))}</ul>}
        </section>
      </div>
    </>
  )
}

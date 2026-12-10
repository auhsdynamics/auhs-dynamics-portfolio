import { Link } from 'react-router-dom'
import Section from './Section'
import Tilt from './Tilt'
import { useSite } from '../lib/site'

export const fmt = (t) => (t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '')

export function PostCard({ p }) {
  return (
    <Tilt max={7}><Link to={`/blog/${p.slug}`} className="card group block overflow-hidden transition hover:border-gold/50">
      {p.cover && <img src={p.cover} alt="" className="h-44 w-full object-cover" loading="lazy" />}
      <div className="p-6"><p className="text-xs uppercase tracking-[0.2em] text-gold-light">{fmt(p.publishedAt)}</p><h3 className="mt-2 text-lg font-semibold text-white group-hover:text-gold-light">{p.title}</h3><p className="mt-2 text-sm font-light text-slate-400">{p.excerpt}</p></div>
    </Link></Tilt>
  )
}

export default function BlogTeaser() {
  const { posts } = useSite()
  if (!posts.length) return null
  return (
    <Section id="blog" eyebrow="Journal" title="Latest from the blog">
      <div className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p) => <PostCard key={p.id} p={p} />)}</div>
      <Link to="/blog" className="btn-ghost mt-10">All articles</Link>
    </Section>
  )
}

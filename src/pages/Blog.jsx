import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Markdown from '../lib/markdown'
import { PostCard, fmt } from '../components/BlogTeaser'
import { useSite } from '../lib/site'

export function BlogList() {
  const { posts, loading } = useSite()
  useEffect(() => { document.title = 'Blog | AUHS Dynamics'; window.scrollTo(0, 0) }, [])
  return (
    <>
      <Navbar always />
      <main className="container-x min-h-[70vh] pb-24 pt-32">
        <p className="eyebrow">Journal</p><h1 className="h2">Blog</h1>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.id} p={p} />)}</div>
        {!loading && !posts.length && <p className="mt-10 text-slate-400">No articles yet.</p>}
      </main>
      <Footer />
    </>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const { posts, loading } = useSite()
  const p = posts.find((x) => x.slug === slug)
  useEffect(() => { if (p) document.title = `${p.title} | AUHS Dynamics`; window.scrollTo(0, 0) }, [p])
  return (
    <>
      <Navbar always />
      <main className="container-x min-h-[70vh] max-w-3xl pb-24 pt-32">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-gold-light"><ArrowLeft size={16} /> All articles</Link>
        {p ? (
          <article className="mt-8">
            <p className="text-xs uppercase tracking-[0.2em] text-gold-light">{fmt(p.publishedAt)}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{p.title}</h1>
            {p.cover && <img src={p.cover} alt="" className="mt-8 w-full rounded-2xl border border-white/10" />}
            <div className="mt-8"><Markdown source={p.content} /></div>
          </article>
        ) : <p className="mt-10 text-slate-400">{loading ? 'Loading…' : 'Article not found.'}</p>}
      </main>
      <Footer />
    </>
  )
}

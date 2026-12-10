import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useSite } from '../lib/site'

// Compact sticky bar that slides in after the hero (the hero has its own nav).
export default function Navbar({ always = false }) {
  const { projects, posts } = useSite()
  const [open, setOpen] = useState(false)
  const [show, setShow] = useState(always)
  useEffect(() => {
    if (always) return
    const on = () => setShow(window.scrollY > window.innerHeight * 0.75)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [always])
  const base = always ? '/' : ''
  const LINKS = [['About', '#about'], ['Services', '#services'], ...(projects.length ? [['Projects', '#projects']] : []), ...(posts.length ? [['Blog', '/blog']] : []), ['Contact', '#contact']]
  const href = (h) => (h.startsWith('/') ? h : base + h)
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/85 backdrop-blur-xl transition duration-300 ${show ? 'translate-y-0' : '-translate-y-full'}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href={base + '#top'} className="flex items-center gap-3">
          <img src="/mark.png" alt="" className="h-7 w-auto" />
          <span className="text-sm font-semibold tracking-[0.25em] text-white">AUHS <span className="font-light text-gold-light">DYNAMICS</span></span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map(([l, h]) => (<li key={h}><a href={href(h)} className="text-sm text-slate-300 transition hover:text-gold-light">{l}</a></li>))}
        </ul>
        <a href={base + '#contact'} className="btn-gold hidden !py-2 md:inline-flex">Start a project</a>
        <button className="p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </nav>
      {open && (
        <ul className="container-x flex flex-col gap-1 pb-5 md:hidden">
          {LINKS.map(([l, h]) => (<li key={h}><a href={href(h)} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-slate-200 hover:bg-white/5">{l}</a></li>))}
        </ul>
      )}
    </header>
  )
}

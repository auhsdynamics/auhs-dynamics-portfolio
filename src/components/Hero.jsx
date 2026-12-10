import { useEffect, useMemo, useRef, useState } from 'react'
import '../hero.css'
import { useSite } from '../lib/site'
import { iconFor } from './icons'

const TECH = ['circuit', 'code', 'globe', 'chip']

export default function Hero() {
  const { content: c, services, projects, posts } = useSite()
  const [open, setOpen] = useState(false)
  const embers = useMemo(() => Array.from({ length: 16 }, (_, k) => ({
    left: 14 + (k / 15) * 100 * 0.72, x: Math.round((Math.random() * 2 - 1) * 60), d: (5 + Math.random() * 5).toFixed(1), dl: (Math.random() * 8).toFixed(1),
  })), [])
  const root = useRef(null)
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
    const el = root.current; if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const set = (rx, ry) => { el.style.setProperty('--rx', rx.toFixed(2)); el.style.setProperty('--ry', ry.toFixed(2)) }
    let mx = 0, sc = 0
    const mm = (e) => { mx = (e.clientX / innerWidth - 0.5) * 2; apply() }
    const sg = () => { sc = Math.min(1, scrollY / innerHeight); apply() }
    const apply = () => set(sc * 14, mx * 5)
    window.addEventListener('mousemove', mm, { passive: true }); window.addEventListener('scroll', sg, { passive: true })
    return () => { window.removeEventListener('mousemove', mm); window.removeEventListener('scroll', sg) }
  }, [])
  const links = [['Services', '#services'], ...(projects.length ? [['Projects', '#projects']] : []), ['About', '#about'], ...(posts.length ? [['Blog', '#blog']] : []), ['Contact', '#contact']]
  const track = services.length ? [...services, ...services, ...services, ...services] : []
  return (
    <div className="hero-root" id="top" ref={root}>
      <div className="page">
        <header className="nav">
          <a className="brand" href="#top" aria-label="AUHS Dynamics"><img alt="" src="/mark.png" /><span><b>AUHS</b> Dynamics</span></a>
          <nav className={`links${open ? ' open' : ''}`} aria-label="Main" onClick={() => setOpen(false)}>
            {links.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          </nav>
          <a className="nav-cta" href="#contact">Start a Project</a>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>
        </header>

        <section className="copy">
          <div className="badge"><span className="dot" />{c.heroBadge}</div>
          <h1><span className="l a">{c.heroTitle1}</span><span className="l a"> <em>{c.heroTitle2}</em></span></h1>
          <p className="sub a">{c.heroText}</p>
          <div className="btns"><a className="btn fill a" href="#contact">Start a Project</a><a className="btn line a" href="#services">Our Services</a></div>
        </section>

        {track.length > 0 && (
          <div className="strip a" aria-label="Our services">
            <div className="track">
              {track.map((s, i) => { const I = iconFor(s.icon); return <div className="item" key={i}><I strokeWidth={1.6} />{s.title}</div> })}
            </div>
          </div>
        )}

        <section className="zone" aria-label="Founder">
          <div className="scene">
            <div className="glowfar" /><div className="rays" /><div className="ring" /><div className="ring2" />
            <svg className="flare" viewBox="0 0 100 100" aria-hidden="true">
              <defs><linearGradient id="fg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0" /><stop offset=".25" stopColor="#ffb35c" /><stop offset=".7" stopColor="#e2822a" /><stop offset="1" stopColor="#a24a12" stopOpacity="0" /></linearGradient></defs>
              <path className="f1" pathLength="1" d="M60 6.5 C 72 -4, 90 6, 92 22 C 93 28, 88 30, 84 26" />
              <path className="f2" pathLength="1" d="M33 8 C 24 -3, 8 3, 5 18 C 4 24, 9 27, 13 23" />
              <path className="f3" pathLength="1" d="M47 3.5 C 50 -6, 62 -6, 66 2" />
            </svg>
            <div className="sphere" role="img" aria-label="Technology imagery: circuits, code, globe and processor">
              <div className="slides">{TECH.map((t) => <img key={t} className="slide" alt="" src={`/tech/${t}.jpg`} loading="eager" />)}</div>
            </div>
            <div className="seal"><img alt="AUHS Dynamics logo" src="/mark.png" /></div>
            <div>{embers.map((e, i) => <i key={i} className="ember" style={{ left: e.left + '%', '--x': e.x + 'px', '--d': e.d + 's', '--dl': e.dl + 's' }} />)}</div>
          </div>
          <div className="cap a" style={{ animationDelay: '1.6s' }}><b>Engineering the Future</b></div>
        </section>
      </div>
    </div>
  )
}

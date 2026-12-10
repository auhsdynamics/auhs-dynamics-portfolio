import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Section from './Section'
import Tilt from './Tilt'
import { useSite, trackClick } from '../lib/site'

export default function Projects() {
  const { projects } = useSite()
  const [cat, setCat] = useState('All')
  if (!projects.length) return null
  const cats = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))]
  const list = projects.filter((p) => cat === 'All' || p.category === cat)
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work" intro="A look at the kind of products we build.">
      {cats.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          {cats.map((c) => (<button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? 'border-gold bg-gold text-navy-950' : 'border-white/15 text-slate-300 hover:border-gold/60'}`}>{c}</button>))}
        </div>
      )}
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const real = p.link && p.link !== '#'
            const Tag = real ? motion.a : motion.div
            return (
              <Tag layout key={p.id} {...(real ? { href: p.link, target: '_blank', rel: 'noopener noreferrer' } : {})} onClick={() => trackClick(p.id)}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }}
                className="card tilt-3d group overflow-hidden transition hover:border-gold/50">
                <div className="relative h-48 overflow-hidden bg-navy-800">
                  {p.image ? <img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /> : (<>
                    <div className="absolute inset-0" style={{ background: `radial-gradient(circle at ${30 + i * 18}% 30%, rgba(212,175,95,0.35), transparent 55%), radial-gradient(circle at 80% 80%, rgba(96,150,235,0.25), transparent 50%)` }} />
                    <div className="bg-grid absolute inset-0 opacity-60" />
                  </>)}
                  {p.category && <span className="absolute bottom-4 left-5 rounded-full bg-navy-950/70 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-gold-light">{p.category}</span>}
                  {p.placeholder && <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-navy-950/60 px-3 py-1 text-[10px] uppercase tracking-widest text-slate-300">Sample</span>}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4"><h3 className="text-lg font-semibold text-white">{p.title}</h3>{real && <ArrowUpRight className="shrink-0 text-gold" size={20} />}</div>
                  <p className="mt-2 text-sm font-light text-slate-400">{p.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{(p.tech || []).map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300">{t}</li>)}</ul>
                </div>
              </Tag>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}

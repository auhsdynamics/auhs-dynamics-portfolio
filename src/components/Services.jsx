import { motion } from 'framer-motion'
import Tilt from './Tilt'
import Cube3D from './Cube3D'
import Section from './Section'
import { useSite } from '../lib/site'
import { iconFor } from './icons'
import { PROCESS } from '../data'

export default function Services() {
  const { services } = useSite()
  if (!services.length) return null
  return (
    <Section id="services" eyebrow="Services" title="Everything you need to build and scale" intro="End-to-end digital solutions, delivered with care." className="bg-navy-900/30">
      <Cube3D size={110} className="absolute right-[8%] top-24 hidden lg:block" />
      <div className="flex flex-wrap justify-center gap-5" style={{ perspective: 1100 }}>
        {services.map((s, i) => {
          const Icon = iconFor(s.icon)
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 50, rotateY: i % 2 ? 28 : -28, scale: 0.92 }} whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay: i * 0.09, ease: [0.2, 0.7, 0.2, 1] }}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
              <Tilt as="article" className="card group h-full p-7 hover:border-gold/50">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light shadow-[0_0_24px_rgba(212,175,95,0.25)]" style={{ transform: 'translateZ(40px)' }}><Icon size={22} /></span>
                <h3 className="mt-5 text-lg font-semibold text-white" style={{ transform: 'translateZ(26px)' }}>{s.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-slate-400" style={{ transform: 'translateZ(14px)' }}>{s.text}</p>
              </Tilt>
            </motion.div>
          )
        })}
      </div>
      <ol className="mt-16 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((p) => (<li key={p.n}><span className="gold-text text-2xl font-semibold">{p.n}</span><p className="mt-2 font-medium text-white">{p.title}</p><p className="mt-1 text-sm font-light text-slate-400">{p.text}</p></li>))}
      </ol>
    </Section>
  )
}

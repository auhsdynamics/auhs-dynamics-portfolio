import { motion } from 'framer-motion'
import Section from './Section'
import Tilt from './Tilt'
import { useSite } from '../lib/site'

const VALUES = [['Innovate', 'We explore better ways to solve real problems.'], ['Develop', 'We build clean, secure and scalable software.'], ['Grow', 'We stay with you as your product evolves.']]

export default function About() {
  const { content: c } = useSite()
  return (
    <Section id="about" eyebrow="About" title={c.aboutHeading}>
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.figure initial={{ opacity: 0, y: 40, rotateY: -24 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} style={{ transformPerspective: 1000 }} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rounded-3xl bg-gold-grad opacity-20 blur-xl" aria-hidden />
          <img src={c.founderPhoto || '/founder.jpg'} alt={`${c.founderName}, ${c.founderRole}`} className="relative aspect-[4/5] w-full rounded-2xl border border-gold/40 object-cover" loading="lazy" />
          <figcaption className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent p-5 pt-16">
            <p className="text-lg font-semibold text-white">{c.founderName}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-light">{c.founderRole}</p>
          </figcaption>
        </motion.figure>
        <div>
          <p className="text-xl font-light leading-relaxed text-slate-200">{c.founderBio}</p>
          {c.aboutExtra && <p className="mt-5 font-light leading-relaxed text-slate-400">{c.aboutExtra}</p>}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {VALUES.map(([t, d]) => (<Tilt key={t} className="card p-5" max={14}><p className="gold-text text-lg font-semibold" style={{ transform: 'translateZ(24px)' }}>{t}</p><p className="mt-2 text-sm font-light text-slate-400" style={{ transform: 'translateZ(10px)' }}>{d}</p></Tilt>))}
          </div>
        </div>
      </div>
    </Section>
  )
}

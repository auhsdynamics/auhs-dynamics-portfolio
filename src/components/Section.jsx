import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 sm:py-28 ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(212,175,95,0.16),transparent_70%)]" />
      <div className="container-x relative" style={{ perspective: 1000 }}>
        <motion.div initial={{ opacity: 0, y: 40, rotateX: 32 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }} style={{ transformOrigin: '50% 100%' }} className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h2">{title}</h2>
          {intro && <p className="mt-4 font-light leading-relaxed text-slate-400">{intro}</p>}
        </motion.div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

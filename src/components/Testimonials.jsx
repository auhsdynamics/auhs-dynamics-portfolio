import { Quote } from 'lucide-react'
import Section from './Section'
import Tilt from './Tilt'
import { useSite } from '../lib/site'

export default function Testimonials() {
  const { testimonials } = useSite()
  if (!testimonials.length) return null
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="What clients say" className="bg-navy-900/30">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <Tilt as="figure" key={t.id} className="card p-7">
            <Quote className="text-gold" size={22} />
            <blockquote className="mt-4 font-light leading-relaxed text-slate-200">“{t.text}”</blockquote>
            <figcaption className="mt-5 border-t border-white/10 pt-4"><p className="font-medium text-white">{t.name}</p><p className="text-sm text-slate-400">{[t.role, t.company].filter(Boolean).join(', ')}</p></figcaption>
          </Tilt>
        ))}
      </div>
    </Section>
  )
}

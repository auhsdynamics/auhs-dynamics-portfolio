import Section from './Section'
import Tilt from './Tilt'
import { useSite } from '../lib/site'

export default function Skills() {
  const { skills } = useSite()
  if (!skills.length) return null
  return (
    <Section id="skills" eyebrow="Skills" title="Our technology stack">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((g) => (
          <Tilt key={g.id} className="card p-6" max={7}>
            <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-gold-light">{g.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{(g.items || []).map((s) => <li key={s} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-slate-200">{s}</li>)}</ul>
          </Tilt>
        ))}
      </div>
    </Section>
  )
}

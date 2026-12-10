import { SKILLS } from '../data'
export default function Marquee() {
  const items = Object.values(SKILLS).flat()
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-black/40 py-5 backdrop-blur" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[.25em] text-slate-400">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />{t}
          </span>
        ))}
      </div>
    </div>
  )
}

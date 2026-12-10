import { useState } from 'react'
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react'
import Section from './Section'
import { useSite } from '../lib/site'
import { store } from '../lib/store'

export default function Contact() {
  const { site } = useSite()
  const [f, setF] = useState({ name: '', email: '', service: '', message: '' })
  const [state, setState] = useState('idle')
  const { services } = useSite()
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault(); setState('sending')
    try {
      await store.submitInquiry({ name: f.name.trim().slice(0, 120), email: f.email.trim().slice(0, 160), service: f.service.slice(0, 120), message: f.message.trim().slice(0, 4000) })
      setState('done'); setF({ name: '', email: '', service: '', message: '' })
    } catch { setState('error') }
  }
  const field = 'w-full rounded-xl border border-white/10 bg-navy-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-gold'
  const rows = [[Mail, site.email, `mailto:${site.email}`], [Phone, site.phone, `tel:${(site.phone || '').replace(/\s/g, '')}`], site.whatsapp && [MessageCircle, 'WhatsApp', `https://wa.me/${site.whatsapp}`], [MapPin, site.location, null]].filter(Boolean).filter((r) => r[1])
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something great" intro="Tell us about your project and we will get back to you." className="bg-navy-900/30">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-5">
          {rows.map(([I, t, h]) => (
            <li key={t} className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light"><I size={18} /></span>
              {h ? <a href={h} className="text-slate-200 hover:text-gold-light">{t}</a> : <span className="text-slate-200">{t}</span>}
            </li>
          ))}
          <li className="flex flex-wrap gap-5 pt-2">{(site.socials || []).filter((s) => s.href && s.href !== '#').map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-gold-light">{s.label}</a>)}</li>
        </ul>
        {state === 'done' ? (
          <div className="card flex flex-col items-center justify-center gap-3 p-10 text-center"><CheckCircle2 className="text-gold" size={40} /><p className="text-xl font-semibold text-white">Thank you!</p><p className="text-slate-400">Your message has been received. We will reply soon.</p><button className="btn-ghost mt-3" onClick={() => setState('idle')}>Send another</button></div>
        ) : (
          <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="sr-only">Name</span><input required maxLength={120} className={field} placeholder="Your name" value={f.name} onChange={set('name')} /></label>
              <label><span className="sr-only">Email</span><input required type="email" maxLength={160} className={field} placeholder="Your email" value={f.email} onChange={set('email')} /></label>
            </div>
            <label className="block"><span className="sr-only">Service</span>
              <select className={field} value={f.service} onChange={set('service')}><option value="">What do you need? (optional)</option>{services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}</select></label>
            <label className="block"><span className="sr-only">Message</span><textarea required rows={5} maxLength={4000} className={field} placeholder="Tell us about your project" value={f.message} onChange={set('message')} /></label>
            {state === 'error' && <p className="text-sm text-red-400">Could not send. Please try again or email us directly.</p>}
            <button className="btn-gold w-full disabled:opacity-60" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
          </form>
        )}
      </div>
    </Section>
  )
}

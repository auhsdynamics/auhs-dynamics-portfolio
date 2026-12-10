import { createContext, useContext, useRef, useState } from 'react'
import { X, Upload, Trash2 } from 'lucide-react'
import { compressImage } from '../lib/image'

export const Ctx = createContext(null)
export const useAdmin = () => useContext(Ctx)

export const inputCls = 'w-full rounded-lg border border-white/10 bg-navy-900/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-gold'
export const btn = {
  gold: 'inline-flex items-center justify-center gap-2 rounded-lg bg-gold-grad px-4 py-2 text-sm font-semibold text-navy-950 transition hover:brightness-110 disabled:opacity-50',
  ghost: 'inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-sm text-slate-200 transition hover:border-gold/60 hover:text-white disabled:opacity-50',
  danger: 'inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/40 px-3.5 py-2 text-sm text-red-300 transition hover:bg-red-500/10 disabled:opacity-50',
}

export function PageHeader({ title, sub, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-2xl font-semibold text-white">{title}</h1>{sub && <p className="mt-1 text-sm text-slate-400">{sub}</p>}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

export function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:p-8" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`w-full ${wide ? 'max-w-3xl' : 'max-w-xl'} rounded-2xl border border-white/10 bg-navy-900 shadow-2xl`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4"><h2 className="text-lg font-semibold text-white">{title}</h2><button onClick={onClose} aria-label="Close" className="text-slate-400 hover:text-white"><X size={20} /></button></div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export function Badge({ children, tone = 'gray' }) {
  const t = { gray: 'bg-white/10 text-slate-300', gold: 'bg-gold/15 text-gold-light', green: 'bg-emerald-500/15 text-emerald-300', blue: 'bg-electric/15 text-blue-300', red: 'bg-red-500/15 text-red-300' }[tone]
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${t}`}>{children}</span>
}

function ImageField({ value, onChange }) {
  const ref = useRef(); const [err, setErr] = useState('')
  const pick = async (e) => {
    const f = e.target.files?.[0]; if (!f) return
    try { setErr(''); onChange(await compressImage(f)) } catch (x) { setErr(x.message) }
    e.target.value = ''
  }
  return (
    <div>
      {value && <img src={value} alt="" className="mb-3 max-h-48 rounded-lg border border-white/10" />}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn.ghost} onClick={() => ref.current.click()}><Upload size={15} /> {value ? 'Replace image' : 'Upload image'}</button>
        {value && <button type="button" className={btn.danger} onClick={() => onChange('')}><Trash2 size={15} /> Remove</button>}
      </div>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={pick} />
      {!value?.startsWith?.('data:') && <input className={`${inputCls} mt-2`} placeholder="…or paste an image URL" value={value || ''} onChange={(e) => onChange(e.target.value)} />}
      {err && <p className="mt-2 text-sm text-red-400">{err}</p>}
    </div>
  )
}

export function FieldInput({ f, value, onChange }) {
  const v = value ?? ''
  switch (f.type) {
    case 'textarea': return <textarea rows={f.rows || 4} className={inputCls} value={v} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />
    case 'markdown': return <textarea rows={14} className={`${inputCls} font-mono`} value={v} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />
    case 'select': return <select className={inputCls} value={v} onChange={(e) => onChange(e.target.value)}>{f.options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
    case 'tags': return <input className={inputCls} value={Array.isArray(value) ? value.join(', ') : v} placeholder="Comma separated" onChange={(e) => onChange(e.target.value.split(',').map((x) => x.trimStart()))} onBlur={(e) => onChange(e.target.value.split(',').map((x) => x.trim()).filter(Boolean))} />
    case 'image': return <ImageField value={v} onChange={onChange} />
    case 'bool': return (
      <label className="flex cursor-pointer items-center gap-3"><input type="checkbox" className="h-4 w-4 accent-[#d4af5f]" checked={!!value} onChange={(e) => onChange(e.target.checked)} /><span className="text-sm text-slate-300">{f.hint}</span></label>)
    case 'number': return <input type="number" className={inputCls} value={v} onChange={(e) => onChange(Number(e.target.value))} />
    default: return <input type={f.type === 'url' ? 'url' : 'text'} className={inputCls} value={v} placeholder={f.placeholder} maxLength={f.max || 300} onChange={(e) => onChange(e.target.value)} />
  }
}

export function Fields({ fields, form, setForm }) {
  return (
    <div className="space-y-5">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="mb-1.5 block text-sm font-medium text-slate-200">{f.label}{f.required && <span className="text-gold"> *</span>}</label>
          <FieldInput f={f} value={form[f.key]} onChange={(val) => setForm((p) => ({ ...p, [f.key]: val }))} />
          {f.help && <p className="mt-1.5 text-xs text-slate-500">{f.help}</p>}
        </div>
      ))}
    </div>
  )
}

export const fmtDate = (t) => (t ? new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '')

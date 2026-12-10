import { useEffect, useMemo, useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import { store } from '../lib/store'
import { useAdmin, PageHeader, Modal, Badge, inputCls, btn, fmtDate } from './ui'

const STATUS = { new: ['New', 'gold'], in_progress: ['In progress', 'blue'], closed: ['Closed', 'green'] }

export default function Inquiries() {
  const { isOwner, log, toast } = useAdmin()
  const [items, setItems] = useState(null)
  const [sel, setSel] = useState(null)
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const load = async () => setItems((await store.list('inquiries')).sort((a, b) => b.createdAt - a.createdAt))
  useEffect(() => { load().catch((e) => toast(e.message, true)) }, []) // eslint-disable-line
  const shown = useMemo(() => (items || []).filter((i) => (filter === 'all' || i.status === filter) && `${i.name} ${i.email} ${i.message} ${i.service}`.toLowerCase().includes(q.toLowerCase())), [items, filter, q])
  const save = async () => {
    try { await store.save('inquiries', sel.id, { status: sel.status, notes: sel.notes || '' }); log('Updated inquiry', sel.name); toast('Saved'); setSel(null); load() } catch (e) { toast(e.message, true) }
  }
  const del = async () => {
    if (!confirm('Delete this inquiry permanently?')) return
    try { await store.remove('inquiries', sel.id); log('Deleted inquiry', sel.name); setSel(null); load() } catch (e) { toast(e.message, true) }
  }
  const csv = () => {
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const rows = [['Date', 'Name', 'Email', 'Service', 'Status', 'Message', 'Notes'], ...shown.map((i) => [fmtDate(i.createdAt), i.name, i.email, i.service, i.status, i.message, i.notes])]
    const url = URL.createObjectURL(new Blob([rows.map((r) => r.map(esc).join(',')).join('\n')], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: 'inquiries.csv' }).click(); URL.revokeObjectURL(url)
  }
  return (
    <>
      <PageHeader title="Inquiries" sub="Messages from the contact form."><button className={btn.ghost} onClick={csv} disabled={!shown.length}><Download size={15} /> Export CSV</button></PageHeader>
      <div className="mb-4 flex flex-wrap gap-3">
        <input className={`${inputCls} max-w-xs`} placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={`${inputCls} max-w-[11rem]`} value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All statuses</option>{Object.entries(STATUS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
      </div>
      {!items ? <p className="text-slate-400">Loading…</p> : shown.length === 0 ? <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-400">No inquiries found.</div> : (
        <ul className="space-y-3">{shown.map((i) => (
          <li key={i.id}><button onClick={() => setSel({ ...i })} className="w-full rounded-xl border border-white/10 bg-navy-900/60 p-4 text-left transition hover:border-gold/50">
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-medium text-white">{i.name} <span className="font-normal text-slate-400">· {i.email}</span></p><Badge tone={STATUS[i.status]?.[1]}>{STATUS[i.status]?.[0] || i.status}</Badge></div>
            <p className="mt-1 truncate text-sm text-slate-300">{i.message}</p><p className="mt-1 text-xs text-slate-500">{fmtDate(i.createdAt)}{i.service ? ` · ${i.service}` : ''}</p>
          </button></li>))}</ul>
      )}
      {sel && (
        <Modal title={`Inquiry from ${sel.name}`} onClose={() => setSel(null)}>
          <p className="text-sm text-slate-400"><a className="text-gold-light underline" href={`mailto:${sel.email}`}>{sel.email}</a> · {fmtDate(sel.createdAt)}{sel.service ? ` · ${sel.service}` : ''}</p>
          <p className="mt-4 whitespace-pre-wrap rounded-lg bg-black/30 p-4 text-sm leading-relaxed text-slate-200">{sel.message}</p>
          <label className="mt-5 block text-sm font-medium text-slate-200">Status</label>
          <select className={`${inputCls} mt-1.5`} value={sel.status} onChange={(e) => setSel({ ...sel, status: e.target.value })}>{Object.entries(STATUS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
          <label className="mt-4 block text-sm font-medium text-slate-200">Internal notes</label>
          <textarea rows={4} className={`${inputCls} mt-1.5`} value={sel.notes || ''} onChange={(e) => setSel({ ...sel, notes: e.target.value })} />
          <div className="mt-6 flex justify-between gap-2">{isOwner ? <button className={btn.danger} onClick={del}><Trash2 size={15} /> Delete</button> : <span />}<button className={btn.gold} onClick={save}>Save</button></div>
        </Modal>
      )}
    </>
  )
}

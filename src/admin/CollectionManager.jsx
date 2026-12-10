import { useCallback, useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react'
import { store } from '../lib/store'
import { useAdmin, PageHeader, Modal, Fields, Badge, btn } from './ui'

export default function CollectionManager({ col, title, sub, noun, fields, summary, defaults, orderable = true, beforeSave, sortBy }) {
  const { log, toast } = useAdmin()
  const [items, setItems] = useState(null)
  const [form, setForm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    const l = await store.list(col)
    l.sort(sortBy || ((a, b) => (a.order ?? 999) - (b.order ?? 999)))
    setItems(l)
  }, [col, sortBy])
  useEffect(() => { load().catch((e) => setErr(e.message)) }, [load])

  const save = async (e) => {
    e.preventDefault(); setErr('')
    const miss = fields.find((f) => f.required && !String(form[f.key] ?? '').trim())
    if (miss) return setErr(`${miss.label} is required`)
    setBusy(true)
    try {
      let data = { ...form }
      if (orderable && !form.id) data.order = Math.max(0, ...items.map((i) => i.order || 0)) + 1
      if (beforeSave) data = beforeSave(data, items)
      await store.save(col, form.id, data)
      log(`${form.id ? 'Updated' : 'Created'} ${noun}`, data.title || data.name)
      toast(`${noun[0].toUpperCase() + noun.slice(1)} saved`); setForm(null); await load()
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const remove = async (it) => {
    if (!confirm(`Delete this ${noun}? This cannot be undone.`)) return
    try { await store.remove(col, it.id); log(`Deleted ${noun}`, it.title || it.name); toast('Deleted'); await load() } catch (x) { toast(x.message, true) }
  }
  const toggle = async (it) => {
    try { await store.save(col, it.id, { published: !it.published, ...(col === 'posts' && !it.published && !it.publishedAt ? { publishedAt: Date.now() } : {}) }); log(it.published ? `Unpublished ${noun}` : `Published ${noun}`, it.title || it.name); await load() } catch (x) { toast(x.message, true) }
  }
  const move = async (i, d) => {
    const a = items[i], b = items[i + d]; if (!b) return
    const oa = a.order ?? i + 1, ob = b.order ?? i + 1 + d
    try { await store.save(col, a.id, { order: ob === oa ? ob + d : ob }); await store.save(col, b.id, { order: oa }); await load() } catch (x) { toast(x.message, true) }
  }

  return (
    <>
      <PageHeader title={title} sub={sub}><button className={btn.gold} onClick={() => { setErr(''); setForm({ ...defaults }) }}><Plus size={16} /> Add {noun}</button></PageHeader>
      {err && !form && <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{err}</p>}
      {!items ? <p className="text-slate-400">Loading…</p> : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-400">No {title.toLowerCase()} yet. Click “Add {noun}” to create the first one.</div>
      ) : (
        <ul className="space-y-3">
          {items.map((it, i) => {
            const s = summary(it)
            return (
              <li key={it.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-navy-900/60 p-4">
                {s.thumb && <img src={s.thumb} alt="" className="h-14 w-20 rounded-md object-cover" />}
                <div className="min-w-0 flex-1"><p className="truncate font-medium text-white">{s.primary}</p><p className="truncate text-sm text-slate-400">{s.secondary}</p></div>
                <button onClick={() => toggle(it)} title="Click to toggle" aria-label="Toggle published"><Badge tone={it.published ? 'green' : 'gray'}>{it.published ? 'Published' : 'Draft'}</Badge></button>
                <div className="flex gap-1.5">
                  {orderable && <><button className={btn.ghost} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUp size={15} /></button><button className={btn.ghost} onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down"><ArrowDown size={15} /></button></>}
                  <button className={btn.ghost} onClick={() => { setErr(''); setForm({ ...it }) }}><Pencil size={15} /> Edit</button>
                  <button className={btn.danger} onClick={() => remove(it)} aria-label="Delete"><Trash2 size={15} /></button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {form && (
        <Modal title={`${form.id ? 'Edit' : 'Add'} ${noun}`} onClose={() => setForm(null)} wide={fields.some((f) => f.type === 'markdown')}>
          <form onSubmit={save}>
            <Fields fields={fields} form={form} setForm={setForm} />
            {err && <p className="mt-4 text-sm text-red-400">{err}</p>}
            <div className="mt-6 flex justify-end gap-2"><button type="button" className={btn.ghost} onClick={() => setForm(null)}>Cancel</button><button className={btn.gold} disabled={busy}>{busy ? 'Saving…' : 'Save'}</button></div>
          </form>
        </Modal>
      )}
    </>
  )
}

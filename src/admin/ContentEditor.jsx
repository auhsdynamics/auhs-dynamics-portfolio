import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { store } from '../lib/store'
import { DEFAULT_SITE, DEFAULT_CONTENT } from '../lib/seed'
import { useAdmin, PageHeader, Fields, inputCls, btn } from './ui'

const CONTENT = [
  { key: 'heroBadge', label: 'Hero badge text', type: 'text', max: 60 },
  { key: 'heroTitle1', label: 'Hero headline (line 1)', type: 'text', max: 60 },
  { key: 'heroTitle2', label: 'Hero headline (line 2, gold)', type: 'text', max: 60 },
  { key: 'heroText', label: 'Hero description', type: 'textarea', rows: 3 },
  { key: 'founderName', label: 'Founder name', type: 'text' },
  { key: 'founderRole', label: 'Founder role', type: 'text' },
  { key: 'founderPhoto', label: 'Founder photo', type: 'image', help: 'Shown in the hero and About section. Use a clear portrait with the face in the upper half.' },
  { key: 'founderBio', label: 'Founder bio', type: 'textarea', rows: 3 },
  { key: 'aboutHeading', label: 'About heading', type: 'text' },
  { key: 'aboutExtra', label: 'About paragraph', type: 'textarea', rows: 3 },
  { key: 'seoTitle', label: 'SEO title', type: 'text', help: 'Shown in the browser tab and search results.' },
  { key: 'seoDescription', label: 'SEO description', type: 'textarea', rows: 2 },
]
const SITE = [
  { key: 'email', label: 'Email', type: 'text' }, { key: 'phone', label: 'Phone', type: 'text' },
  { key: 'whatsapp', label: 'WhatsApp number', type: 'text', help: 'Country code, digits only. Example: 923001234567' },
  { key: 'location', label: 'Location', type: 'text', help: 'City and country, e.g. Karachi, Pakistan' },
]

function Card({ title, children }) { return <section className="mb-8 rounded-2xl border border-white/10 bg-navy-900/60 p-6"><h2 className="mb-5 text-lg font-semibold text-white">{title}</h2>{children}</section> }

export default function ContentEditor() {
  const { log, toast } = useAdmin()
  const [content, setContent] = useState(null)
  const [site, setSite] = useState(null)
  const [busy, setBusy] = useState('')
  useEffect(() => {
    (async () => {
      setContent({ ...DEFAULT_CONTENT, ...((await store.get('settings', 'content')) || {}) })
      setSite({ ...DEFAULT_SITE, ...((await store.get('settings', 'site')) || {}) })
    })().catch((e) => toast(e.message, true))
  }, []) // eslint-disable-line
  const save = async (id, data, label) => {
    setBusy(id)
    try { const { id: _i, ...rest } = data; await store.save('settings', id, rest); log(`Updated ${label}`, ''); toast(`${label} saved`) } catch (e) { toast(e.message, true) } finally { setBusy('') }
  }
  if (!content || !site) return <p className="text-slate-400">Loading…</p>
  const setSocial = (i, k, v) => setSite((s) => ({ ...s, socials: s.socials.map((x, j) => (j === i ? { ...x, [k]: v } : x)) }))
  return (
    <>
      <PageHeader title="Site content" sub="Hero, founder, About, contact details and SEO." />
      <Card title="Page content">
        <Fields fields={CONTENT} form={content} setForm={setContent} />
        <div className="mt-6"><button className={btn.gold} disabled={busy === 'content'} onClick={() => save('content', content, 'Page content')}>{busy === 'content' ? 'Saving…' : 'Save page content'}</button></div>
      </Card>
      <Card title="Contact details & social links">
        <Fields fields={SITE} form={site} setForm={setSite} />
        <div className="mt-5"><p className="mb-2 text-sm font-medium text-slate-200">Social links</p>
          <div className="space-y-2">{(site.socials || []).map((s, i) => (
            <div key={i} className="flex gap-2"><input className={`${inputCls} max-w-[10rem]`} placeholder="Label" value={s.label} onChange={(e) => setSocial(i, 'label', e.target.value)} /><input className={inputCls} placeholder="https://…" value={s.href} onChange={(e) => setSocial(i, 'href', e.target.value)} /><button className={btn.ghost} aria-label="Remove" onClick={() => setSite((x) => ({ ...x, socials: x.socials.filter((_, j) => j !== i) }))}><X size={16} /></button></div>))}</div>
          <button className={`${btn.ghost} mt-3`} onClick={() => setSite((x) => ({ ...x, socials: [...(x.socials || []), { label: '', href: '' }] }))}><Plus size={15} /> Add link</button>
        </div>
        <div className="mt-6"><button className={btn.gold} disabled={busy === 'site'} onClick={() => save('site', site, 'Contact details')}>{busy === 'site' ? 'Saving…' : 'Save contact details'}</button></div>
      </Card>
    </>
  )
}

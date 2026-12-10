import { useEffect, useState } from 'react'
import { UserPlus, Trash2 } from 'lucide-react'
import { store } from '../lib/store'
import { useAdmin, PageHeader, Modal, Badge, inputCls, btn } from './ui'

export default function Team() {
  const { staff, log, toast } = useAdmin()
  const [users, setUsers] = useState(null)
  const [form, setForm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const load = async () => setUsers(await store.list('users'))
  useEffect(() => { load().catch((e) => toast(e.message, true)) }, []) // eslint-disable-line
  const add = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { await store.createStaff({ ...form, email: form.email.trim() }); log('Added team member', form.email); toast('Team member added'); setForm(null); load() }
    catch (x) { setErr(x.code === 'auth/email-already-in-use' ? 'This email already has an account.' : x.code === 'auth/weak-password' ? 'Password must be at least 6 characters.' : x.message) } finally { setBusy(false) }
  }
  const role = async (u, r) => { try { await store.save('users', u.id, { role: r }); log('Changed role', `${u.email} → ${r}`); load() } catch (x) { toast(x.message, true) } }
  const remove = async (u) => {
    if (!confirm(`Remove ${u.email}? They will lose access to the admin panel immediately.`)) return
    try { await store.remove('users', u.id); log('Removed team member', u.email); load() } catch (x) { toast(x.message, true) }
  }
  return (
    <>
      <PageHeader title="Team" sub="Owners manage everything. Editors manage content and inquiries."><button className={btn.gold} onClick={() => { setErr(''); setForm({ name: '', email: '', password: '', role: 'editor' }) }}><UserPlus size={16} /> Add member</button></PageHeader>
      {!users ? <p className="text-slate-400">Loading…</p> : (
        <ul className="space-y-3">{users.map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-navy-900/60 p-4">
            <div className="min-w-0 flex-1"><p className="truncate font-medium text-white">{u.name || u.email}{u.id === staff.uid && <span className="ml-2 text-xs text-slate-500">(you)</span>}</p><p className="truncate text-sm text-slate-400">{u.email}</p></div>
            {u.id === staff.uid ? <Badge tone="gold">{u.role}</Badge> : (<>
              <select className={`${inputCls} !w-auto`} value={u.role} onChange={(e) => role(u, e.target.value)} aria-label="Role"><option value="editor">Editor</option><option value="owner">Owner</option></select>
              <button className={btn.danger} onClick={() => remove(u)} aria-label="Remove"><Trash2 size={15} /></button></>)}
          </li>))}</ul>
      )}
      {form && (
        <Modal title="Add team member" onClose={() => setForm(null)}>
          <form onSubmit={add} className="space-y-4">
            <div><label className="mb-1.5 block text-sm text-slate-200">Name</label><input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="mb-1.5 block text-sm text-slate-200">Email</label><input required type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><label className="mb-1.5 block text-sm text-slate-200">Temporary password</label><input required minLength={6} type="text" className={inputCls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><p className="mt-1 text-xs text-slate-500">Share it privately. They can change it with “Forgot password” on the login page.</p></div>
            <div><label className="mb-1.5 block text-sm text-slate-200">Role</label><select className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="editor">Editor</option><option value="owner">Owner</option></select></div>
            {err && <p className="text-sm text-red-400">{err}</p>}
            <div className="flex justify-end gap-2"><button type="button" className={btn.ghost} onClick={() => setForm(null)}>Cancel</button><button className={btn.gold} disabled={busy}>{busy ? 'Adding…' : 'Add member'}</button></div>
          </form>
        </Modal>
      )}
    </>
  )
}

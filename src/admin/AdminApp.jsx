import { useEffect, useMemo, useState, useCallback } from 'react'
import { NavLink, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { LayoutDashboard, FileText, Briefcase, FolderKanban, Wrench, Quote, Inbox, Users, History, ExternalLink, LogOut, Menu, X, FileEdit, FlaskConical } from 'lucide-react'
import { store, isConfigured, DEMO_LOGIN } from '../lib/store'
import { Ctx, inputCls, btn } from './ui'
import Dashboard from './Dashboard'
import ContentEditor from './ContentEditor'
import Inquiries from './Inquiries'
import Team from './Team'
import Activity from './Activity'
import { Services, Projects, Skills, Testimonials, Posts } from './pages'

function Login() {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { await store.signIn(email.trim(), pw) } catch (x) { setErr(/invalid|wrong|user-not-found|credential/i.test(x.code + x.message) ? 'Invalid email or password.' : x.message) } finally { setBusy(false) }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 p-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-white/10 bg-navy-900/80 p-8 shadow-2xl">
        <img src="/mark.png" alt="AUHS Dynamics" className="mx-auto h-10" />
        <h1 className="mt-5 text-center text-xl font-semibold text-white">Admin sign in</h1>
        {!isConfigured && <p className="mt-4 rounded-lg border border-gold/30 bg-gold/10 p-3 text-xs leading-relaxed text-gold-light">Demo mode (Firebase not connected). Use <b>{DEMO_LOGIN.email}</b> / <b>{DEMO_LOGIN.password}</b>. Data is stored only in this browser.</p>}
        <label className="mt-6 block text-sm text-slate-300">Email<input type="email" required autoComplete="username" className={`${inputCls} mt-1.5`} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="mt-4 block text-sm text-slate-300">Password<input type="password" required autoComplete="current-password" className={`${inputCls} mt-1.5`} value={pw} onChange={(e) => setPw(e.target.value)} /></label>
        {err && <p className="mt-4 text-sm text-red-400">{err}</p>}
        <button className={`${btn.gold} mt-6 w-full`} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="/" className="mt-5 block text-center text-sm text-slate-400 hover:text-gold-light">← Back to website</a>
      </form>
    </div>
  )
}

function NoAccess({ user, error, onOwnerCreated }) {
  const [busy, setBusy] = useState(false)
  const [setupError, setSetupError] = useState('')
  const isConfiguredOwner = user.uid === 'xKZbIE2eadaqp6VfkRjBSHBe75g2'
  const createOwner = async () => {
    setBusy(true); setSetupError('')
    try {
      await store.save('users', user.uid, { email: user.email, name: 'AUHS Dynamics Owner', role: 'owner', createdAt: Date.now() })
      onOwnerCreated()
    } catch (e) { setSetupError(e.message) } finally { setBusy(false) }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 p-5"><div className="w-full max-w-md rounded-2xl border border-white/10 bg-navy-900/80 p-8 text-center">
      <h1 className="text-xl font-semibold text-white">No admin access</h1>
      <p className="mt-3 text-sm text-slate-400">{user.email} is signed in but is not on the team list.{error ? ` (${error})` : ''}</p>
      {isConfiguredOwner ? (
        <>
          <p className="mt-3 text-xs text-slate-500">This is the configured owner account. Create the owner profile once to enable the admin dashboard.</p>
          {setupError && <p className="mt-3 text-sm text-red-400">{setupError}</p>}
          <button className={`${btn.gold} mt-6 w-full`} onClick={createOwner} disabled={busy}>{busy ? 'Creating owner profile…' : 'Create owner profile'}</button>
        </>
      ) : (
        <p className="mt-3 text-xs text-slate-500">Ask an existing owner to add this account in Team.</p>
      )}
      <button className={`${btn.ghost} mt-3 w-full`} onClick={() => store.signOut()}>Sign out</button></div></div>
  )
}

const NAV = [
  ['/admin', 'Dashboard', LayoutDashboard, true], ['/admin/content', 'Site content', FileEdit], ['/admin/services', 'Services', Wrench], ['/admin/projects', 'Projects', FolderKanban],
  ['/admin/skills', 'Skills', Briefcase], ['/admin/testimonials', 'Testimonials', Quote], ['/admin/posts', 'Blog', FileText], ['/admin/inquiries', 'Inquiries', Inbox],
  ['/admin/team', 'Team', Users, false, true], ['/admin/activity', 'Activity log', History, false, true],
]

function Layout({ staff, ctx }) {
  const [open, setOpen] = useState(false)
  const items = NAV.filter((n) => !n[4] || ctx.isOwner)
  const side = (
    <nav className="flex h-full flex-col" aria-label="Admin">
      <div className="flex items-center gap-3 px-5 py-5"><img src="/mark.png" alt="" className="h-7" /><span className="text-sm font-semibold tracking-[0.2em] text-white">ADMIN</span></div>
      <ul className="flex-1 space-y-1 overflow-y-auto px-3">
        {items.map(([to, label, I, end]) => (
          <li key={to}><NavLink to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${isActive ? 'bg-gold/15 text-gold-light' : 'text-slate-300 hover:bg-white/5'}`}><I size={17} />{label}</NavLink></li>
        ))}
      </ul>
      <div className="border-t border-white/10 p-4 text-sm">
        <p className="truncate text-white">{staff.name || staff.email}</p><p className="mb-3 text-xs capitalize text-slate-500">{staff.role}</p>
        <a href="/" target="_blank" rel="noreferrer" className="mb-2 flex items-center gap-2 text-slate-400 hover:text-gold-light"><ExternalLink size={15} /> View website</a>
        <button onClick={() => store.signOut()} className="flex items-center gap-2 text-slate-400 hover:text-red-300"><LogOut size={15} /> Sign out</button>
      </div>
    </nav>
  )
  return (
    <div className="min-h-screen bg-navy-950 text-slate-300 lg:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/10 bg-navy-900/50 lg:block">{side}</aside>
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-navy-950/90 px-4 py-3 backdrop-blur lg:hidden"><span className="text-sm font-semibold tracking-[0.2em] text-white">ADMIN</span><button onClick={() => setOpen(true)} aria-label="Menu"><Menu size={22} className="text-white" /></button></div>
      {open && <div className="fixed inset-0 z-50 flex lg:hidden"><div className="w-72 bg-navy-900">{side}</div><button className="flex-1 bg-black/60" onClick={() => setOpen(false)} aria-label="Close menu"><X className="m-4 text-white" /></button></div>}
      <main className="min-w-0 flex-1 p-5 sm:p-8">
        {!isConfigured && <div className="mb-6 flex items-start gap-3 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm text-gold-light"><FlaskConical size={18} className="mt-0.5 shrink-0" /><p><b>Demo mode.</b> Firebase is not connected, so everything you change is saved only in this browser. Add your Firebase keys (see README) to go live.</p></div>}
        <Outlet />
      </main>
      {ctx.toastMsg && <div role="status" className={`fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-medium shadow-xl ${ctx.toastMsg.error ? 'bg-red-500 text-white' : 'bg-gold text-navy-950'}`}>{ctx.toastMsg.text}</div>}
    </div>
  )
}

export default function AdminApp() {
  const [auth, setAuth] = useState({ loading: true, user: null, staff: null, error: '' })
  const [toastMsg, setToastMsg] = useState(null)
  useEffect(() => store.onAuth(async (u) => {
    if (!u) return setAuth({ loading: false, user: null, staff: null, error: '' })
    try { const s = await store.get('users', u.uid); setAuth({ loading: false, user: u, staff: s ? { ...s, uid: u.uid } : null, error: '' }) }
    catch (e) { setAuth({ loading: false, user: u, staff: null, error: e.message }) }
  }), [])
  useEffect(() => { document.title = 'Admin | AUHS Dynamics'; let m = document.querySelector('meta[name=robots]'); if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.appendChild(m) } m.content = 'noindex' }, [])
  const toast = useCallback((text, error = false) => { setToastMsg({ text, error }); setTimeout(() => setToastMsg(null), 2800) }, [])
  const staff = auth.staff
  const log = useCallback((action, target) => { if (staff) store.save('activity', null, { uid: staff.uid, email: staff.email, action, target: target || '', at: Date.now() }).catch(() => {}) }, [staff])
  const ctx = useMemo(() => ({ staff, isOwner: staff?.role === 'owner', log, toast, toastMsg }), [staff, log, toast, toastMsg])

  if (auth.loading) return <div className="flex min-h-screen items-center justify-center bg-navy-950 text-slate-400">Loading…</div>
  if (!auth.user) return <Login />
  if (!staff) return <NoAccess user={auth.user} error={auth.error} onOwnerCreated={() => window.location.reload()} />
  return (
    <Ctx.Provider value={ctx}>
      <Routes>
        <Route element={<Layout staff={staff} ctx={ctx} />}>
          <Route index element={<Dashboard />} />
          <Route path="content" element={<ContentEditor />} />
          <Route path="services" element={<Services />} />
          <Route path="projects" element={<Projects />} />
          <Route path="skills" element={<Skills />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="posts" element={<Posts />} />
          <Route path="inquiries" element={<Inquiries />} />
          {ctx.isOwner && <Route path="team" element={<Team />} />}
          {ctx.isOwner && <Route path="activity" element={<Activity />} />}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </Ctx.Provider>
  )
}

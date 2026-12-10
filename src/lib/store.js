// Data layer. Uses Firebase (Auth + Firestore) when configured, otherwise a
// browser-only DEMO store so the site and admin can be tried without any setup.
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, getDocs, getDoc, doc, setDoc, addDoc, deleteDoc, query, where, increment } from 'firebase/firestore'
import { getAuth, signInWithEmailAndPassword, signOut as fbSignOut, onAuthStateChanged, createUserWithEmailAndPassword } from 'firebase/auth'
import { seedAll } from './seed'

const env = import.meta.env
const cfg = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  appId: env.VITE_FIREBASE_APP_ID,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID,
}
export const isConfigured = Boolean(cfg.apiKey && cfg.projectId && cfg.appId)
export const DEMO_LOGIN = { email: 'demo@auhs.dev', password: 'demo1234' }

const clean = (o) => JSON.parse(JSON.stringify(o))
const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

// ------------------------------------------------------------------ Firebase
function firebaseStore() {
  const app = initializeApp(cfg)
  const db = getFirestore(app)
  const auth = getAuth(app)
  const snap2list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))
  return {
    mode: 'firebase',
    async list(col, { publishedOnly = false } = {}) {
      const ref = collection(db, col)
      return snap2list(await getDocs(publishedOnly ? query(ref, where('published', '==', true)) : ref))
    },
    async get(col, id) {
      const s = await getDoc(doc(db, col, id))
      return s.exists() ? { id: s.id, ...s.data() } : null
    },
    async save(col, id, data) {
      const d = clean(col === 'users' ? { ...data } : { ...data, updatedAt: Date.now() })
      delete d.id
      if (id) { await setDoc(doc(db, col, id), d, { merge: true }); return id }
      const r = await addDoc(collection(db, col), { createdAt: Date.now(), ...d })
      return r.id
    },
    async remove(col, id) { await deleteDoc(doc(db, col, id)) },
    async bump(col, id, field) { await setDoc(doc(db, col, id), { [field]: increment(1) }, { merge: true }) },
    async submitInquiry(data) { await addDoc(collection(db, 'inquiries'), { ...data, status: 'new', notes: '', createdAt: Date.now() }) },
    // auth
    onAuth: (cb) => onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email } : null)),
    signIn: (email, pw) => signInWithEmailAndPassword(auth, email, pw),
    signOut: () => fbSignOut(auth),
    // Owner creates a teammate: uses a secondary app so the owner stays signed in.
    async createStaff({ email, password, name, role }) {
      const sec = initializeApp(cfg, 'secondary-' + Date.now())
      const secAuth = getAuth(sec)
      const cred = await createUserWithEmailAndPassword(secAuth, email, password)
      await fbSignOut(secAuth)
      await setDoc(doc(db, 'users', cred.user.uid), { email, name, role, createdAt: Date.now() })
      return cred.user.uid
    },
  }
}

// ---------------------------------------------------------------------- Demo
function demoStore() {
  const KEY = 'auhs_demo_db_v1'
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } }
  let db = load()
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* ignore */ } }
  const t = (c) => (db[c] ||= {})
  const listeners = new Set()
  const sessionUser = () => { try { return JSON.parse(sessionStorage.getItem('auhs_demo_user')) } catch { return null } }
  const s = {
    mode: 'demo',
    async list(col, { publishedOnly = false } = {}) {
      return Object.entries(t(col)).map(([id, v]) => ({ id, ...v })).filter((x) => !publishedOnly || x.published === true)
    },
    async get(col, id) { const v = t(col)[id]; return v ? { id, ...v } : null },
    async save(col, id, data) {
      const d = clean({ ...data, updatedAt: Date.now() }); delete d.id
      const key = id || rid()
      t(col)[key] = id ? { ...(t(col)[key] || {}), ...d } : { createdAt: Date.now(), ...d }
      persist(); return key
    },
    async remove(col, id) { delete t(col)[id]; persist() },
    async bump(col, id, field) { const r = (t(col)[id] ||= {}); r[field] = (r[field] || 0) + 1; persist() },
    async submitInquiry(data) { await s.save('inquiries', null, { ...data, status: 'new', notes: '' }) },
    onAuth(cb) { listeners.add(cb); cb(sessionUser()); return () => listeners.delete(cb) },
    async signIn(email, pw) {
      const staff = Object.entries(t('users')).find(([, u]) => u.email.toLowerCase() === email.toLowerCase())
      const ok = (email.toLowerCase() === DEMO_LOGIN.email && pw === DEMO_LOGIN.password) || (staff && staff[1].password === pw)
      if (!ok) throw Object.assign(new Error('Invalid email or password'), { code: 'auth/invalid-credential' })
      const uid = email.toLowerCase() === DEMO_LOGIN.email ? 'demo-owner' : staff[0]
      const u = { uid, email }
      sessionStorage.setItem('auhs_demo_user', JSON.stringify(u)); listeners.forEach((f) => f(u))
    },
    async signOut() { sessionStorage.removeItem('auhs_demo_user'); listeners.forEach((f) => f(null)) },
    async createStaff({ email, password, name, role }) {
      const id = await s.save('users', null, { email, name, role, password }) // password stored only in demo mode
      return id
    },
  }
  if (!db) {
    db = {}
    t('users')['demo-owner'] = { email: DEMO_LOGIN.email, name: 'Demo Owner', role: 'owner' }
    persist()
    seedAll(s, { demo: true })
  }
  return s
}

export const store = isConfigured ? firebaseStore() : demoStore()

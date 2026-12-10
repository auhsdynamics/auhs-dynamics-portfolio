import { useEffect, useState } from 'react'
import { store } from '../lib/store'
import { PageHeader, fmtDate } from './ui'

export default function Activity() {
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => { store.list('activity').then((l) => setRows(l.sort((a, b) => b.at - a.at).slice(0, 200))).catch((e) => setErr(e.message)) }, [])
  return (
    <>
      <PageHeader title="Activity log" sub="Who changed what (latest 200 actions)." />
      {err && <p className="text-red-400">{err}</p>}
      {!rows ? <p className="text-slate-400">Loading…</p> : rows.length === 0 ? <p className="text-slate-400">No activity yet.</p> : (
        <div className="overflow-x-auto rounded-2xl border border-white/10"><table className="w-full text-left text-sm"><thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-400"><tr><th className="p-3">When</th><th className="p-3">User</th><th className="p-3">Action</th><th className="p-3">Item</th></tr></thead>
          <tbody className="divide-y divide-white/10">{rows.map((r) => (<tr key={r.id}><td className="whitespace-nowrap p-3 text-slate-400">{fmtDate(r.at)}</td><td className="p-3 text-slate-200">{r.email}</td><td className="p-3 text-white">{r.action}</td><td className="p-3 text-slate-400">{r.target}</td></tr>))}</tbody></table></div>
      )}
    </>
  )
}

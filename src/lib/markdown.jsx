// Tiny, safe markdown renderer (no HTML injection): headings, lists, quotes, bold, italic, code, links.
import { Fragment } from 'react'

function inline(text, key) {
  const parts = []
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0, m, i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const t = m[0]
    if (t.startsWith('**')) parts.push(<strong key={i++} className="text-white">{t.slice(2, -2)}</strong>)
    else if (t.startsWith('`')) parts.push(<code key={i++} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm">{t.slice(1, -1)}</code>)
    else if (t.startsWith('[')) {
      const [, label, url] = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)
      const ok = /^(https?:|mailto:|\/)/i.test(url)
      parts.push(ok ? <a key={i++} href={url} className="text-gold-light underline underline-offset-4" rel="noopener noreferrer">{label}</a> : label)
    } else parts.push(<em key={i++}>{t.slice(1, -1)}</em>)
    last = m.index + t.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <Fragment key={key}>{parts}</Fragment>
}

export default function Markdown({ source = '' }) {
  const blocks = source.replace(/\r/g, '').split(/\n{2,}/)
  return (
    <div className="space-y-5 leading-8 text-slate-300">
      {blocks.map((b, i) => {
        const lines = b.split('\n')
        if (/^###\s/.test(b)) return <h3 key={i} className="pt-2 text-xl font-semibold text-white">{inline(b.replace(/^###\s/, ''), i)}</h3>
        if (/^##\s/.test(b)) return <h2 key={i} className="pt-4 text-2xl font-semibold text-white">{inline(b.replace(/^##\s/, ''), i)}</h2>
        if (/^#\s/.test(b)) return <h2 key={i} className="pt-4 text-3xl font-semibold text-white">{inline(b.replace(/^#\s/, ''), i)}</h2>
        if (lines.every((l) => /^[-*]\s/.test(l))) return <ul key={i} className="list-disc space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{inline(l.replace(/^[-*]\s/, ''), j)}</li>)}</ul>
        if (lines.every((l) => /^\d+\.\s/.test(l))) return <ol key={i} className="list-decimal space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\.\s/, ''), j)}</li>)}</ol>
        if (/^>\s/.test(b)) return <blockquote key={i} className="border-l-2 border-gold pl-4 italic text-slate-400">{inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '), i)}</blockquote>
        return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l, j)}</Fragment>)}</p>
      })}
    </div>
  )
}

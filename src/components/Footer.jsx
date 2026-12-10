import { Link } from 'react-router-dom'
import { useSite } from '../lib/site'

export default function Footer() {
  const { posts } = useSite()
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} AUHS Dynamics. All rights reserved.</p>
        <p className="flex items-center gap-5"><span className="text-xs uppercase tracking-[0.25em] text-gold/80">Engineering the Future</span>{posts.length > 0 && <Link to="/blog" className="hover:text-gold-light">Blog</Link>}</p>
      </div>
    </footer>
  )
}

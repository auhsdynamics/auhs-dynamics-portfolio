import { useEffect, useRef } from 'react'

// Fixed full-page 3D network globe that slowly rotates and reacts to scroll + mouse.
export default function Scene3D() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = 170, pts = []
    for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = Math.PI * (1 + Math.sqrt(5)) * i; pts.push([Math.cos(t) * r, y, Math.sin(t) * r]) }
    let w, h, dpr, raf, last = 0, mx = 0, my = 0, tmx = 0, tmy = 0
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px' }
    const draw = (ts) => {
      raf = requestAnimationFrame(draw)
      if (document.hidden || ts - last < 33) return; last = ts
      mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05
      ctx.clearRect(0, 0, w, h)
      const R = Math.min(w, h) * 0.5, cx = w * 0.5 + mx * 30 * dpr, cy = h * 0.5 + my * 20 * dpr
      const a = (reduce ? 0.6 : ts * 0.00006) + scrollY * 0.0007, b = 0.35 + my * 0.15 + Math.sin(scrollY * 0.0009) * 0.2
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b)
      const P = pts.map(([x, y, z]) => { const x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb; const k = 1.6 / (2.4 - z2); return [cx + x1 * R * k, cy + y1 * R * k, z2] })
      ctx.lineWidth = 1 * dpr
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], dz = pts[i][2] - pts[j][2], d = dx * dx + dy * dy + dz * dz
        if (d < 0.2) { const al = (1 - d / 0.2) * 0.2 * ((P[i][2] + P[j][2]) / 2 + 1.2) / 2.2; ctx.strokeStyle = (i + j) % 5 ? `rgba(212,175,95,${al})` : `rgba(246,190,110,${al})`; ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke() }
      }
      for (let i = 0; i < N; i++) { const al = 0.15 + 0.5 * (P[i][2] + 1) / 2; ctx.fillStyle = `rgba(246,218,150,${al})`; ctx.beginPath(); ctx.arc(P[i][0], P[i][1], (1.2 + P[i][2]) * dpr * 1.2, 0, 6.283); ctx.fill() }
      if (reduce) cancelAnimationFrame(raf)
    }
    const mm = (e) => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5 }
    size(); raf = requestAnimationFrame(draw)
    addEventListener('resize', size); addEventListener('mousemove', mm, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('mousemove', mm) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-60" />
}

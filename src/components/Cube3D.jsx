// Pure-CSS rotating 3D cube (decorative).
export default function Cube3D({ size = 120, className = '' }) {
  const h = size / 2
  const faces = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)']
  return (
    <div aria-hidden className={`pointer-events-none ${className}`} style={{ width: size, height: size, perspective: size * 6 }}>
      <div className="cube-3d" style={{ width: size, height: size }}>
        {faces.map((f, i) => (
          <span key={i} className="absolute inset-0 rounded-md border border-gold/50 bg-gradient-to-br from-gold/15 to-transparent shadow-[0_0_30px_rgba(212,175,95,0.25)_inset]" style={{ transform: `${f} translateZ(${h}px)` }} />
        ))}
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light shadow-[0_0_20px_6px_rgba(246,218,150,0.6)]" />
      </div>
    </div>
  )
}

import { useRef } from 'react'

// Mouse-follow 3D tilt with a soft gold glare. Children may use translateZ() for depth layers.
export default function Tilt({ children, className = '', max = 9, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const move = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const el = ref.current, r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    el.style.transition = 'transform .08s linear'
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max * 1.2).toFixed(2)}deg) translateZ(8px)`
    el.style.setProperty('--gx', px * 100 + '%'); el.style.setProperty('--gy', py * 100 + '%'); el.style.setProperty('--ga', '1')
  }
  const leave = () => { const el = ref.current; el.style.transition = 'transform .5s cubic-bezier(.2,.7,.2,1)'; el.style.transform = ''; el.style.setProperty('--ga', '0') }
  return (
    <Tag ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt-3d ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

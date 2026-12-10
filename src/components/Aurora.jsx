import { useScroll, useSpring, motion } from 'framer-motion'
export function Aurora() { return <div className="aurora" aria-hidden><i /><i /><i /></div> }
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div className="progress-bar" style={{ scaleX }} />
}

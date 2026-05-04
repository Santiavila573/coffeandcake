import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [visible,  setVisible]  = useState(false)
  const [hovered,  setHovered]  = useState(false)
  const [clicking, setClicking] = useState(false)

  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)

  // Spring-delayed ring
  const rx = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.4 })
  const ry = useSpring(my, { stiffness: 180, damping: 22, mass: 0.4 })

  // Very slow aura
  const ax = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.8 })
  const ay = useSpring(my, { stiffness: 50, damping: 20, mass: 0.8 })

  // Scale springs
  const ringScale = useSpring(hovered ? 2.2 : 1, { stiffness: 280, damping: 22 })
  const dotScale  = useSpring(clicking ? 0.5 : hovered ? 0 : 1, { stiffness: 400, damping: 22 })

  useEffect(() => {
    const move  = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); setVisible(true) }
    const over  = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      setHovered(!!t.closest('a,button,[role="button"],input,textarea,select,[data-cursor]'))
    }
    const down  = () => setClicking(true)
    const up    = () => setClicking(false)
    const leave = () => setVisible(false)

    window.addEventListener('mousemove',  move,  { passive: true })
    window.addEventListener('mouseover',  over)
    window.addEventListener('mousedown',  down)
    window.addEventListener('mouseup',    up)
    document.documentElement.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup',   up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [mx, my])

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      {/* CSS spin animation — zero JS overhead */}
      <style>{`
        @keyframes cursor-spin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .cursor-spin { animation: cursor-spin 2.8s linear infinite; }
      `}</style>

      {/* Ambient aura */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9990] rounded-full"
        style={{
          x: ax, y: ay,
          translateX: '-50%', translateY: '-50%',
          width: 240, height: 240,
          opacity: visible ? 0.9 : 0,
          background: 'radial-gradient(circle, rgba(196,136,90,0.05) 0%, transparent 70%)',
        }}
      />

      {/* Conic ring — spins via CSS, position via Framer spring */}
      <motion.div
        className={`fixed top-0 left-0 pointer-events-none z-[9995] rounded-full ${hovered ? 'cursor-spin' : ''}`}
        style={{
          x: rx, y: ry,
          translateX: '-50%', translateY: '-50%',
          scale: ringScale,
          opacity: visible ? (hovered ? 1 : 0.5) : 0,
          width: 40, height: 40,
          background: hovered
            ? 'conic-gradient(from 0deg, rgba(196,136,90,0.85), rgba(212,160,112,0.4), rgba(196,136,90,0.85))'
            : 'none',
          border: hovered ? 'none' : '1px solid rgba(196,136,90,0.45)',
        }}
      />

      {/* Dot — immediate, mix-blend for contrast */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white mix-blend-difference"
        style={{
          x: mx, y: my,
          translateX: '-50%', translateY: '-50%',
          scale: dotScale,
          opacity: visible ? 1 : 0,
          width: 6, height: 6,
        }}
      />
    </>
  )
}

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  // Shift gradient color as you scroll: warm amber → golden
  const backgroundImage = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      'linear-gradient(90deg, #a0632a, #c4885a, #d4a070)',
      'linear-gradient(90deg, #c4885a, #d4a070, #e8c090)',
      'linear-gradient(90deg, #d4a070, #e8c090, #c4885a)',
    ]
  )

  return (
    <>
      {/* Main progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[200]"
        style={{ scaleX, backgroundImage }}
      />
      {/* Glow tail */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[199] blur-[3px]"
        style={{ scaleX, backgroundImage, opacity: 0.6 }}
      />
    </>
  )
}

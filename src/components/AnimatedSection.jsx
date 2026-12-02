import { motion } from 'framer-motion'

// Scroll-reveal wrapper with a gentle spring. Motion is switched off globally for
// visitors who prefer reduced motion (see <MotionConfig reducedMotion="user"> in App.jsx).
const AnimatedSection = ({ children, className = '', delay = 0, direction = 'up', distance = 28 }) => {
  const offset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction]

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.9, delay }}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedSection

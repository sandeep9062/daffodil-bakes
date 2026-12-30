'use client'

import { motion, useReducedMotion } from 'framer-motion'

const petals = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  size: 10 + ((i * 7) % 12),
  delay: (i * 1.3) % 9,
  duration: 11 + ((i * 5) % 8),
  drift: i % 2 === 0 ? 40 : -40,
  color: ['var(--daffodil)', 'var(--strawberry)', 'var(--lavender)', 'var(--pistachio)'][i % 4],
}))

export function FallingPetals() {
  const reduce = useReducedMotion()
  if (reduce) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute -top-8 block opacity-70"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: '100% 0 100% 0',
          }}
          animate={{ y: ['0vh', '110vh'], x: [0, p.drift, 0], rotate: [0, 180, 360] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  )
}

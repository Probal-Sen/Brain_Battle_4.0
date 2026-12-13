import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <Reveal>
      <p className="label">{label}</p>
      <h2 className="h2 mt-4">{title}</h2>
      {children && <p className="mt-5 max-w-xl leading-relaxed text-mute">{children}</p>}
    </Reveal>
  )
}

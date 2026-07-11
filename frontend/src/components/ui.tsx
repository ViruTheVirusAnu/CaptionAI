import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: .65 } }

export function SectionHeading({ label, title, copy }: { label: string; title: ReactNode; copy: string }) {
  return <motion.div {...reveal} className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
    <p className="eyebrow">{label}</p>
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
    <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">{copy}</p>
  </motion.div>
}

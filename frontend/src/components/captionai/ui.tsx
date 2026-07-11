import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { MouseEventHandler, ReactNode } from 'react'
import { reveal } from './motion'

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
}: {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary'
  className?: string
}) {
  const base =
    'inline-flex h-12 items-center justify-center gap-2 rounded-[20px] px-5 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-[#6D5DF6]/20'
  const variants = {
    primary: 'bg-[#6D5DF6] text-white shadow-[0_16px_40px_rgba(109,93,246,0.28)] hover:bg-[#5f50ea]',
    secondary: 'border border-[#E5E7EB] bg-white text-[#111827] shadow-sm hover:border-[#d6d9df] hover:bg-[#F7F7FA]',
  }

  return (
    <motion.button type={type} onClick={onClick} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </motion.button>
  )
}

export function SectionShell({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </section>
  )
}

export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <motion.div {...reveal} className="mx-auto mb-12 max-w-3xl text-center">
      <p className="text-sm font-semibold text-[#6D5DF6]">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6B7280] sm:text-lg">{copy}</p>
    </motion.div>
  )
}

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[20px] border border-[#E5E7EB] bg-[#FAFAFC] text-[#6D5DF6]">
      <Icon size={22} strokeWidth={2.1} />
    </div>
  )
}

import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Bot, Clock3, Crosshair, Layers3 } from 'lucide-react'
import { reveal } from './ui'

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null); const inView = useInView(ref, { once: true }); const count = useMotionValue(0); const rounded = useTransform(count, n => value % 1 ? n.toFixed(1) : Math.round(n).toString())
  useEffect(() => { if (inView) animate(count, value, { duration: 1.8, ease: 'easeOut' }) }, [inView, count, value])
  return <span ref={ref}><motion.span>{rounded}</motion.span>{suffix}</span>
}
const items = [[15, '+', 'AI Agents', Bot], [50, '+', 'Disaster Scenarios', Layers3], [99.9, '%', 'Simulation Accuracy', Crosshair], [24, '/7', 'Monitoring', Clock3]] as const
export default function Stats() { return <section className="relative border-y border-white/[.06] bg-slate-950/40 py-8"><div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(([value, suffix, label, Icon], i) => <motion.div key={label} {...reveal} transition={{ delay: i * .08, duration: .55 }} className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-indigo-400/25 hover:bg-slate-900/70 hover:shadow-card"><div className="flex items-center justify-between"><div><p className="text-3xl font-bold tracking-tight text-white"><Counter value={value} suffix={suffix} /></p><p className="mt-2 text-sm text-slate-400">{label}</p></div><span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500/10 text-indigo-400 transition group-hover:scale-110 group-hover:bg-indigo-500/20"><Icon size={21} /></span></div></motion.div>)}</div></section> }

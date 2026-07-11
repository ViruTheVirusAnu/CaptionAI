import { motion } from 'framer-motion'
import { Bot, LayoutDashboard, Lightbulb, Radar, WandSparkles } from 'lucide-react'
import { SectionHeading, reveal } from './ui'
const steps = [
  [WandSparkles, 'Create Simulation', 'Define the location, event type, and conditions in seconds.'],
  [Bot, 'AI Agents Analyze', 'Specialist agents evaluate infrastructure, population, and risk.'],
  [Radar, 'Predict Impact', 'Models forecast cascading effects across every affected system.'],
  [Lightbulb, 'Generate Recommendations', 'Receive prioritized, evidence-based response actions.'],
  [LayoutDashboard, 'View Dashboard', 'Explore one clear operational picture as events evolve.'],
] as const
export default function HowItWorks() { return <section id="how-it-works" className="relative py-24 sm:py-32"><div className="section-shell"><SectionHeading label="How it works" title={<>From scenario to <span className="text-indigo-400">decisive action</span></>} copy="Five intelligent stages turn complex disaster data into a clear, coordinated response plan." /><div className="relative grid gap-5 md:grid-cols-5"><div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent md:block" />{steps.map(([Icon, title, copy], i) => <motion.article key={title} {...reveal} transition={{ delay: i * .08, duration: .55 }} className="glass group relative rounded-2xl p-5 text-left transition hover:-translate-y-1 hover:border-indigo-400/30 md:bg-transparent md:p-3 md:text-center md:backdrop-blur-none md:hover:bg-slate-900/50"><div className="relative z-10 mb-5 grid h-16 w-16 place-items-center rounded-2xl border border-indigo-400/25 bg-[#0a1023] text-indigo-400 shadow-[0_0_30px_rgba(79,70,229,.15)] transition group-hover:scale-110 group-hover:text-blue-300 md:mx-auto"><Icon size={25} /><span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">{i + 1}</span></div><h3 className="text-sm font-semibold text-white">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-400">{copy}</p></motion.article>)}</div></div></section> }

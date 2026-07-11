import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Bot, CircleGauge, LayoutDashboard, Play, ShieldCheck, Sparkles } from 'lucide-react'

const features = [
  [Bot, 'Multi-Agent AI', 'Simulations'],
  [CircleGauge, 'Real-time Risk', 'Assessment'],
  [ShieldCheck, 'Actionable', 'Recommendations'],
  [LayoutDashboard, 'Interactive', 'Dashboards'],
] as const

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return <section id="top" className="relative flex min-h-[760px] items-center overflow-hidden border-b border-white/[.06] pb-16 pt-28 sm:min-h-[820px] lg:min-h-screen lg:py-32">
    <div className="mesh-bg absolute inset-0" />
    <div className="grid-bg absolute inset-0 opacity-60" />
    <div className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(circle_at_80%_45%,rgba(37,99,235,.15),transparent_42%)]" />

    <div className="section-shell relative grid w-full items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-0">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="relative z-20 max-w-3xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[.09] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[.08em] text-blue-300 shadow-lg shadow-blue-950/20 sm:text-xs">
          <Sparkles size={13} /> AI Powered Disaster Intelligence
        </div>

        <h1 className="max-w-[700px] text-4xl font-bold leading-[1.1] tracking-[-.04em] text-white sm:text-5xl lg:text-[58px]">
          Predict Disaster Impact<br />
          <span className="bg-gradient-to-r from-indigo-500 via-indigo-400 to-blue-300 bg-clip-text text-transparent">Before</span> It Happens
        </h1>

        <p className="mt-6 max-w-[590px] text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
          AI agents simulate real-world disaster scenarios to help<br className="hidden sm:block" /> decision-makers act faster, smarter, and save more lives.
        </p>

        <div id="features" className="mt-8 grid max-w-[730px] grid-cols-2 gap-3 sm:grid-cols-4">
          {features.map(([Icon, lineOne, lineTwo], i) => <motion.div key={lineOne} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 + i * .07 }} whileHover={{ y: -4 }} className="glass group flex min-h-[72px] items-center gap-3 rounded-lg bg-[#06101e]/75 px-3 py-3 shadow-lg shadow-black/10 transition hover:border-blue-400/30 hover:bg-[#081528]/90">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-blue-400/35 bg-blue-500/10 text-blue-400 transition group-hover:scale-110 group-hover:text-cyan-300"><Icon size={16} /></span>
            <p className="text-[10px] font-medium leading-4 text-slate-200 sm:text-[11px]">{lineOne}<br />{lineTwo}</p>
          </motion.div>)}
        </div>

        <div id="simulation" className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <motion.button whileHover={{ scale: 1.035 }} whileTap={{ scale: .98 }} onClick={() => go('how-it-works')} className="group flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold shadow-[0_12px_38px_rgba(79,70,229,.32)] transition hover:shadow-[0_15px_48px_rgba(79,70,229,.48)]">
            Start Simulation <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </motion.button>
          <motion.button whileHover={{ x: 3 }} whileTap={{ scale: .98 }} onClick={() => go('how-it-works')} className="flex items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-sm font-medium text-slate-300 transition hover:text-white">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-white/[.06]"><Play size={11} fill="currentColor" /></span> See How It Works
          </motion.button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 70 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: .1 }} className="relative z-10 mx-auto h-[380px] w-full max-w-[560px] sm:h-[480px] lg:absolute lg:-right-[17%] lg:top-1/2 lg:h-[680px] lg:w-[680px] lg:max-w-none lg:-translate-y-1/2 xl:-right-[12%]">
        <div className="absolute inset-[8%] rounded-full bg-blue-500/25 blur-[80px]" />
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          className="absolute inset-0 overflow-hidden rounded-full border border-blue-300/20 shadow-[0_0_80px_rgba(37,99,235,.25)]"
        >
          <motion.img
            src="/hero-globe.png"
            alt="Rotating digital Earth with global disaster intelligence network"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ rotate: { duration: 80, repeat: Infinity, ease: 'linear' } }}
            className="h-full w-full scale-[1.12] select-none object-cover mix-blend-screen"
          />
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-l from-transparent via-transparent to-[#020617]/25" />
        </motion.div>
        <motion.span animate={reduceMotion ? undefined : { opacity: [.35, 1, .35], scale: [.8, 1.25, .8] }} transition={{ duration: 3, repeat: Infinity }} className="absolute left-[10%] top-[30%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_6px_rgba(103,232,249,.55)]" />
      </motion.div>
    </div>
  </section>
}

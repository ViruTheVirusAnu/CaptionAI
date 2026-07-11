import { motion } from 'framer-motion'
import { processingSteps } from './data'
import { reveal } from './motion'
import { IconTile, SectionHeading, SectionShell } from './ui'

type ProcessingStep = (typeof processingSteps)[number]

function ProcessingCard({ step, index }: { step: ProcessingStep; index: number }) {
  return (
    <motion.div
      {...reveal}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_18px_50px_rgba(17,24,39,0.06)]"
    >
      <IconTile icon={step.icon} />
      <h3 className="mt-6 font-bold text-[#111827]">{step.title}</h3>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#F1F2F5]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${step.progress}%` }}
          transition={{ duration: 1.15, delay: 0.2 + index * 0.12, ease: 'easeOut' }}
          className="h-full rounded-full bg-[#6D5DF6]"
        />
      </div>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, barIndex) => (
          <span
            key={barIndex}
            className={`h-2 flex-1 rounded-full ${barIndex < Math.round(step.progress / 10) ? 'bg-[#6D5DF6]' : 'bg-[#E5E7EB]'}`}
          />
        ))}
      </div>
    </motion.div>
  )
}

export function ProcessingSection({ steps = processingSteps }: { steps?: ProcessingStep[] }) {
  return (
    <SectionShell id="processing" className="pb-24">
      <SectionHeading
        eyebrow="AI processing"
        title="Progress you can actually understand."
        copy="Animated status cards show each stage of the captioning pipeline without hiding the work behind a spinner."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <ProcessingCard key={step.title} step={step} index={index} />
        ))}
      </div>
    </SectionShell>
  )
}

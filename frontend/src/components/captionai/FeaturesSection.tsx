import { motion } from 'framer-motion'
import { featureCards } from './data'
import { reveal } from './motion'
import { IconTile, SectionHeading, SectionShell } from './ui'

function FeatureCard({ feature, index }: { feature: (typeof featureCards)[number]; index: number }) {
  return (
    <motion.article
      {...reveal}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: -7 }}
      className="rounded-[20px] border border-[#E5E7EB] bg-white p-7 shadow-[0_18px_50px_rgba(17,24,39,0.06)]"
    >
      <IconTile icon={feature.icon} />
      <h3 className="mt-8 text-xl font-bold text-[#111827]">{feature.title}</h3>
      <p className="mt-4 leading-7 text-[#6B7280]">{feature.description}</p>
    </motion.article>
  )
}

export function FeaturesSection() {
  return (
    <SectionShell id="features" className="pb-24">
      <SectionHeading
        eyebrow="Features"
        title="Built for the captioning moment."
        copy="A compact product surface with the exact ingredients a hackathon demo needs: upload, process, review, style, export."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {featureCards.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </SectionShell>
  )
}

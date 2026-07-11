import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export function FloatingUploadLink() {
  return (
    <motion.a
      href="#workflow"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-5 right-5 hidden items-center gap-2 rounded-[20px] border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#111827] shadow-[0_18px_50px_rgba(17,24,39,0.12)] transition hover:-translate-y-1 hover:border-[#6D5DF6]/30 lg:flex"
    >
      Upload
      <ChevronRight size={16} />
    </motion.a>
  )
}

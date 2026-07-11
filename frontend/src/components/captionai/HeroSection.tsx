import { motion } from "framer-motion";
import { Play, Sparkles, Upload } from "lucide-react";
import { Button, SectionShell } from "./ui";

type HeroSectionProps = {
  onUploadClick: () => void;
};

export function HeroSection({ onUploadClick }: HeroSectionProps) {
  return (
    <SectionShell className="pb-20 pt-20 sm:pt-28 lg:pb-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-[#6D5DF6] shadow-sm"
        >
          <Sparkles size={16} />
          Powered by AI
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="mt-8 max-w-4xl text-balance text-5xl font-bold tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
        >
          Generate Accurate <span className="text-[#6D5DF6]">Video Captions</span> in Seconds
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16 }}
          className="mt-7 max-w-2xl text-lg leading-8 text-[#6B7280] sm:text-xl"
        >
          Upload a short video and instantly generate timestamped captions using multimodal AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <Button
  onClick={onUploadClick}
  className="w-full min-w-[160px] sm:w-auto"
>
  <Upload size={18} />
  Upload Video
</Button>

<Button
  variant="secondary"
  className="w-full min-w-[160px] sm:w-auto"
  onClick={() =>
    document.getElementById("upload")?.scrollIntoView({
      behavior: "smooth",
    })
  }
>
  <Play size={18} />
  Watch Demo
</Button>
        </motion.div>
      </div>
    </SectionShell>
  );
}
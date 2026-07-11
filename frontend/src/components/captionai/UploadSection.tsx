import { motion } from 'framer-motion'
import { Upload } from 'lucide-react'
import { useRef } from 'react'
import { supportedFormats } from './data'
import { reveal } from './motion'
import { Button, SectionShell } from './ui'

export function UploadSection({
  selectedVideo,
  onVideoSelect,
}: {
  selectedVideo: File | null
  onVideoSelect: (file: File) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  function selectFirstVideo(files: FileList | null) {
    const file = files?.[0]

    if (file) {
      onVideoSelect(file)
    }
  }

  return (
    <SectionShell id="upload" className="pb-24">
      <motion.div
        {...reveal}
        className="mx-auto max-w-4xl rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-[0_28px_90px_rgba(17,24,39,0.08)] sm:p-6"
      >
        <motion.div
          onDragOver={(event) => {
            event.preventDefault()
          }}
          onDrop={(event) => {
            event.preventDefault()
            selectFirstVideo(event.dataTransfer.files)
          }}
          animate={{ backgroundPosition: ['0% 50%', '100% 50%'] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear',
          }}
          className="rounded-[20px] border-2 border-dashed border-[#6D5DF6]/45 bg-[linear-gradient(110deg,#ffffff,#f7f6ff,#ffffff)] bg-[length:220%_220%] px-6 py-14 text-center sm:px-10 sm:py-16"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-[20px] bg-[#6D5DF6] text-white shadow-[0_20px_44px_rgba(109,93,246,0.28)]"
          >
            <Upload size={34} />
          </motion.div>

          <h2 className="mt-8 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Drag & Drop your video here
          </h2>

          <p className="mt-3 text-[#6B7280]">
            {selectedVideo
              ? selectedVideo.name
              : 'Drop a short clip to preview the full AI captioning workflow.'}
          </p>

          <div className="mt-8">
            <input
              id="video-upload"
              ref={inputRef}
              type="file"
              accept="video/mp4,video/quicktime,video/x-msvideo,.mp4,.mov,.avi"
              className="hidden"
              onChange={(event) => selectFirstVideo(event.target.files)}
            />

            <Button
              variant="secondary"
              onClick={() => inputRef.current?.click()}
            >
              Browse Files
            </Button>
          </div>

          <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
            <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                Supported formats
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {supportedFormats.map((format) => (
                  <span
                    key={format}
                    className="rounded-full border border-[#E5E7EB] bg-[#FAFAFC] px-3 py-1.5 text-sm font-semibold text-[#111827]"
                  >
                    {format}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                Maximum size
              </p>

              <p className="mt-4 text-3xl font-bold tracking-tight text-[#111827]">
                500 MB
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </SectionShell>
  )
}
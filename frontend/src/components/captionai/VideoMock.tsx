import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { resultVideo } from './data'

type VideoMockProps = {
  videoUrl: string | null
  filename: string | null
  onTimeUpdate?: (currentTime: number) => void
  seekTo?: number | null
}

export function VideoMock({
  videoUrl,
  filename,
  onTimeUpdate,
  seekTo,
}: VideoMockProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (
      seekTo !== null &&
      seekTo !== undefined &&
      videoRef.current
    ) {
      videoRef.current.currentTime = seekTo
      videoRef.current.play().catch(() => {
        // Browser may block autoplay in some cases.
      })
    }
  }, [seekTo])

  return (
    <div className="overflow-hidden rounded-[20px] bg-[#111827] shadow-[0_30px_80px_rgba(17,24,39,0.22)]">
      <div className="relative aspect-video">
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            className="absolute inset-0 h-full w-full object-cover"
            onTimeUpdate={(event) => {
              onTimeUpdate?.(event.currentTarget.currentTime)
            }}
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_18%,rgba(109,93,246,0.38),transparent_30%),linear-gradient(135deg,#111827,#22283a_46%,#0f172a)]" />

            <div className="absolute inset-x-8 top-8 grid grid-cols-3 gap-3 opacity-60">
              <div className="h-24 rounded-[20px] bg-white/10" />
              <div className="h-24 rounded-[20px] bg-white/5" />
              <div className="h-24 rounded-[20px] bg-white/10" />
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#111827] shadow-2xl"
                aria-label="Play video"
              >
                <Play size={30} fill="currentColor" />
              </motion.button>
            </div>

            <div className="absolute inset-x-5 bottom-5 rounded-[18px] bg-black/44 p-4 text-white backdrop-blur-sm">
              <p className="text-center text-sm font-medium sm:text-base">
                CaptionAI identifies speech, scene context, and timing in one
                pass.
              </p>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs text-white/70">
                  00:08
                </span>

                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-[42%] rounded-full bg-white" />
                </div>

                <span className="text-xs text-white/70">
                  00:28
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-4 text-white/76">
        <div className="flex min-w-0 items-center gap-3">
          <Play size={17} className="shrink-0" />

          <span className="truncate text-sm">
            {filename || 'Demo clip'}
          </span>
        </div>

        <div className="ml-4 flex shrink-0 items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#6D5DF6]" />

          <span className="text-sm">
            {resultVideo.status}
          </span>
        </div>
      </div>
    </div>
  )
}
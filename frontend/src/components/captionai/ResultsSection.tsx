import { motion } from 'framer-motion'
import { Clock, FileText } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { reveal } from './motion'
import { SectionHeading, SectionShell } from './ui'
import { VideoMock } from './VideoMock'

type TranscriptSegment = {
  start: number
  end: number
  text: string
}

type CaptionResults = {
  baseline?: string
  formal?: string
  sarcastic?: string
  humorous_tech?: string
  humorous_nontech?: string
}

type BackendResult = {
  results?: CaptionResults
  transcript?: string
  transcript_segments?: TranscriptSegment[]
}

function formatTime(seconds: number) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0

  const minutes = Math.floor(safeSeconds / 60)
  const remainingSeconds = Math.floor(safeSeconds % 60)

  return `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds
  ).padStart(2, '0')}`
}

function RawTranscriptTimeline({
  segments,
  currentTime,
  onSegmentClick,
}: {
  segments: TranscriptSegment[]
  currentTime: number
  onSegmentClick: (start: number) => void
}) {
  const activeSegmentRef = useRef<HTMLButtonElement | null>(null)

  const activeIndex = segments.findIndex(
    (segment) =>
      currentTime >= segment.start &&
      currentTime < segment.end
  )

  useEffect(() => {
    if (activeIndex >= 0) {
      activeSegmentRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }
  }, [activeIndex])

  return (
    <motion.div
      {...reveal}
      className="rounded-[20px] border border-[#E5E7EB] bg-white p-5 shadow-[0_24px_70px_rgba(17,24,39,0.08)]"
    >
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <FileText
              size={20}
              className="text-[#6D5DF6]"
            />

            <h2 className="text-xl font-bold text-[#111827]">
              Raw Transcript
            </h2>
          </div>

          <p className="mt-1 text-sm text-[#6B7280]">
            Synchronized with video playback.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-[#6D5DF6]/10 px-3 py-1.5 text-sm font-semibold text-[#6D5DF6]">
          <Clock size={15} />
          {formatTime(currentTime)}
        </div>
      </div>

      <div className="mt-4 max-h-[360px] space-y-3 overflow-y-auto pr-1">
        {segments.length > 0 ? (
          segments.map((segment, index) => {
            const isActive = index === activeIndex

            return (
              <motion.button
                key={`${segment.start}-${segment.end}-${index}`}
                ref={isActive ? activeSegmentRef : null}
                type="button"
                onClick={() => onSegmentClick(segment.start)}
                whileHover={{ x: 3 }}
                className={`grid w-full grid-cols-[62px_1fr] gap-3 rounded-[16px] border p-3 text-left transition ${
                  isActive
                    ? 'border-[#6D5DF6]/40 bg-[#6D5DF6]/[0.09] shadow-[0_10px_30px_rgba(109,93,246,0.12)]'
                    : 'border-[#E5E7EB] bg-white hover:border-[#6D5DF6]/25 hover:bg-[#FAFAFC]'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive
                      ? 'text-[#6D5DF6]'
                      : 'text-[#6B7280]'
                  }`}
                >
                  {formatTime(segment.start)}
                </span>

                <p
                  className={`text-sm leading-6 ${
                    isActive
                      ? 'font-medium text-[#111827]'
                      : 'text-[#374151]'
                  }`}
                >
                  {segment.text}
                </p>
              </motion.button>
            )
          })
        ) : (
          <div className="rounded-[16px] border border-dashed border-[#D1D5DB] bg-[#FAFAFC] p-6 text-center">
            <p className="text-sm text-[#6B7280]">
              No timestamped transcript available.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function AICaptions({
  captions,
}: {
  captions?: CaptionResults
}) {
  const captionItems = [
    {
      label: 'Baseline',
      value: captions?.baseline,
      highlight: true,
    },
    {
      label: 'Formal',
      value: captions?.formal,
      highlight: false,
    },
    {
      label: 'Sarcastic',
      value: captions?.sarcastic,
      highlight: false,
    },
    {
      label: 'Humorous Tech',
      value: captions?.humorous_tech,
      highlight: false,
    },
    {
      label: 'Humorous Non-Tech',
      value: captions?.humorous_nontech,
      highlight: false,
    },
  ]

  return (
    <motion.div
      {...reveal}
      className="mt-8 rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_24px_70px_rgba(17,24,39,0.08)]"
    >
      <div className="border-b border-[#E5E7EB] pb-5">
        <h2 className="text-2xl font-bold text-[#111827]">
          AI Generated Captions
        </h2>

        <p className="mt-2 text-sm text-[#6B7280]">
          Compare the factual baseline with four different AI-generated
          caption styles.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {captionItems.map((item) => (
          <div
            key={item.label}
            className={`rounded-[16px] border p-5 ${
              item.highlight
                ? 'border-[#6D5DF6]/30 bg-[#6D5DF6]/[0.06] md:col-span-2'
                : 'border-[#E5E7EB] bg-white'
            }`}
          >
            <h3 className="mb-2 font-bold text-[#6D5DF6]">
              {item.label}
            </h3>

            <p className="text-sm leading-6 text-[#374151]">
              {item.value || `No ${item.label.toLowerCase()} caption available.`}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export function ResultsSection({
  videoUrl,
  filename,
  results,
}: {
  videoUrl: string | null
  filename: string | null
  results: BackendResult | null
}) {
  const [currentTime, setCurrentTime] = useState(0)
  const [seekTo, setSeekTo] = useState<number | null>(null)

  const transcriptSegments =
    results?.transcript_segments ?? []

  function handleSegmentClick(start: number) {
    setSeekTo(null)

    window.setTimeout(() => {
      setSeekTo(start)
    }, 0)
  }

  return (
    <SectionShell id="demo" className="pb-24">
      <SectionHeading
        eyebrow="Demo workspace"
        title="Review the transcript and AI-generated captions."
        copy="Follow the timestamped raw transcript during video playback, then compare five AI-generated caption styles."
      />

      <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <motion.div {...reveal}>
          <VideoMock
            videoUrl={videoUrl}
            filename={filename}
            onTimeUpdate={setCurrentTime}
            seekTo={seekTo}
          />
        </motion.div>

        <RawTranscriptTimeline
          segments={transcriptSegments}
          currentTime={currentTime}
          onSegmentClick={handleSegmentClick}
        />
      </div>

      <AICaptions captions={results?.results} />
    </SectionShell>
  )
}
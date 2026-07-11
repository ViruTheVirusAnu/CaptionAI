import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { exportCards } from './data'
import { reveal } from './motion'
import {
  IconTile,
  SectionHeading,
  SectionShell,
} from './ui'

type TranscriptSegment = {
  start: number
  end: number
  text: string
}

type BackendResult = {
  transcript?: string

  transcript_segments?: TranscriptSegment[]

  results?: {
    baseline?: string
    formal?: string
    sarcastic?: string
    humorous_tech?: string
    humorous_nontech?: string
  }
}

/*
 * Download generated content as a file.
 */
function downloadFile(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], {
    type: `${mimeType};charset=utf-8`,
  })

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = filename

  document.body.appendChild(link)

  link.click()

  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}

/*
 * Convert seconds into SRT timestamp format.
 *
 * Example:
 * 5.25 seconds
 * becomes
 * 00:00:05,250
 */
function formatSRTTime(seconds: number) {
  const safeSeconds = Math.max(
    0,
    Number.isFinite(seconds) ? seconds : 0
  )

  const totalMilliseconds = Math.round(
    safeSeconds * 1000
  )

  const hours = Math.floor(
    totalMilliseconds / 3_600_000
  )

  const minutes = Math.floor(
    (totalMilliseconds % 3_600_000) / 60_000
  )

  const secs = Math.floor(
    (totalMilliseconds % 60_000) / 1000
  )

  const milliseconds = totalMilliseconds % 1000

  return (
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(secs).padStart(2, '0')},` +
    `${String(milliseconds).padStart(3, '0')}`
  )
}

/*
 * Convert seconds into WebVTT timestamp format.
 *
 * Example:
 * 5.25 seconds
 * becomes
 * 00:00:05.250
 */
function formatVTTTime(seconds: number) {
  const safeSeconds = Math.max(
    0,
    Number.isFinite(seconds) ? seconds : 0
  )

  const totalMilliseconds = Math.round(
    safeSeconds * 1000
  )

  const hours = Math.floor(
    totalMilliseconds / 3_600_000
  )

  const minutes = Math.floor(
    (totalMilliseconds % 3_600_000) / 60_000
  )

  const secs = Math.floor(
    (totalMilliseconds % 60_000) / 1000
  )

  const milliseconds = totalMilliseconds % 1000

  return (
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(secs).padStart(2, '0')}.` +
    `${String(milliseconds).padStart(3, '0')}`
  )
}

/*
 * Generate valid SRT using real Whisper timestamps.
 */
function createSRT(
  segments: TranscriptSegment[]
) {
  return segments
    .map((segment, index) => {
      return `${index + 1}
${formatSRTTime(segment.start)} --> ${formatSRTTime(
        segment.end
      )}
${segment.text.trim()}`
    })
    .join('\n\n')
}

/*
 * Generate valid WebVTT using real Whisper timestamps.
 */
function createVTT(
  segments: TranscriptSegment[]
) {
  const cues = segments
    .map((segment) => {
      return `${formatVTTTime(
        segment.start
      )} --> ${formatVTTTime(segment.end)}
${segment.text.trim()}`
    })
    .join('\n\n')

  return `WEBVTT

${cues}
`
}

/*
 * Generate TXT containing:
 * - Raw transcript
 * - Baseline caption
 * - Four styled AI captions
 */
function createTXT(results: BackendResult) {
  const captions = results.results

  return `AI GENERATED VIDEO CAPTIONS

TRANSCRIPT
----------
${results.transcript || 'No transcript available.'}


BASELINE
--------
${captions?.baseline || 'No baseline caption available.'}


FORMAL
------
${captions?.formal || 'No formal caption available.'}


SARCASTIC
---------
${captions?.sarcastic || 'No sarcastic caption available.'}


HUMOROUS TECH
--------------
${captions?.humorous_tech || 'No humorous tech caption available.'}


HUMOROUS NON-TECH
------------------
${
  captions?.humorous_nontech ||
  'No humorous non-tech caption available.'
}
`
}

function ExportCard({
  item,
  index,
  results,
}: {
  item: (typeof exportCards)[number]
  index: number
  results: BackendResult | null
}) {
  function handleDownload() {
    if (!results) {
      alert(
        'Please upload and process a video first.'
      )
      return
    }

    const transcript = results.transcript?.trim()

    const segments =
      results.transcript_segments ?? []

    /*
     * Download SRT using real Whisper timestamps.
     */
    if (item.title === 'SRT') {
      if (segments.length === 0) {
        alert(
          'No timestamped transcript available for SRT export.'
        )
        return
      }

      downloadFile(
        createSRT(segments),
        'captions.srt',
        'application/x-subrip'
      )

      return
    }

    /*
     * Download WebVTT using real Whisper timestamps.
     */
    if (item.title === 'VTT') {
      if (segments.length === 0) {
        alert(
          'No timestamped transcript available for VTT export.'
        )
        return
      }

      downloadFile(
        createVTT(segments),
        'captions.vtt',
        'text/vtt'
      )

      return
    }

    /*
     * Download complete TXT report.
     */
    if (item.title === 'TXT') {
      if (!transcript && !results.results) {
        alert(
          'No transcript or captions available for TXT export.'
        )
        return
      }

      downloadFile(
        createTXT(results),
        'captions.txt',
        'text/plain'
      )
    }
  }

  return (
    <motion.button
      type="button"
      {...reveal}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
      }}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleDownload}
      className="group w-full rounded-[20px] border border-[#E5E7EB] bg-white p-6 text-left shadow-[0_18px_50px_rgba(17,24,39,0.06)] transition hover:border-[#6D5DF6]/30"
    >
      <div className="flex items-start justify-between gap-4">
        <IconTile icon={item.icon} />

        <Download
          className="text-[#6B7280] transition group-hover:text-[#6D5DF6]"
          size={21}
        />
      </div>

      <h3 className="mt-8 text-2xl font-bold tracking-tight text-[#111827]">
        {item.title}
      </h3>

      <p className="mt-2 font-semibold text-[#6D5DF6]">
        {item.action}
      </p>

      <p className="mt-4 leading-7 text-[#6B7280]">
        {item.description}
      </p>
    </motion.button>
  )
}

export function ExportSection({
  results,
}: {
  results: BackendResult | null
}) {
  return (
    <SectionShell className="pb-24">
      <SectionHeading
        eyebrow="Export"
        title="Deliver captions wherever they need to go."
        copy="Download real timestamped subtitle files and complete AI-generated caption reports."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {exportCards.map((item, index) => (
          <ExportCard
            key={item.title}
            item={item}
            index={index}
            results={results}
          />
        ))}
      </div>
    </SectionShell>
  )
}
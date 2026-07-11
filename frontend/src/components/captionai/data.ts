import {
  Brain,
  Captions,
  Clock3,
  FileText,
  Mic2,
  ScanLine,
  Sparkles,
  Subtitles,
  WandSparkles,
} from 'lucide-react'
import dummyResults from './dummyResults.json'

const exportIconMap = {
  captions: Captions,
  fileText: FileText,
  subtitles: Subtitles,
}

export const captionStyles = ['Formal', 'Sarcastic', 'Humorous Tech', 'Humorous Non-Tech'] as const

export type CaptionStyle = (typeof captionStyles)[number]

export const captionData = dummyResults.captions as Record<CaptionStyle, { time: string; text: string }[]>

export const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Demo', href: '#demo' },
  { label: 'GitHub', href: '#github' },
]

export const supportedFormats = ['MP4', 'MOV', 'AVI']

export const processingSteps = [
  { title: 'Analyzing Frames', icon: ScanLine, progress: 100 },
  { title: 'Speech Recognition', icon: Mic2, progress: 100 },
  { title: 'Generating Captions', icon: WandSparkles, progress: 82 },
  { title: 'Preparing Export', icon: FileText, progress: 100 },
]

export const resultVideo = dummyResults.video

export const exportCards = dummyResults.exports.map((item) => ({
  ...item,
  icon: exportIconMap[item.icon as keyof typeof exportIconMap],
}))

export const featureCards = [
  {
    title: 'AI Video Understanding',
    description: 'CaptionAI reads visual context and speech together, helping captions feel grounded in the scene.',
    icon: Brain,
  },
  {
    title: 'Timestamp Synchronization',
    description: 'Caption rows are prepared for timeline playback with clean active states and export-ready timing.',
    icon: Clock3,
  },
  {
    title: 'Multiple Caption Styles',
    description: 'Switch tone instantly for polished formal captions, social clips, and light demo-friendly variants.',
    icon: Sparkles,
  },
]

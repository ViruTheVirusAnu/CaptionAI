import api from '../../services/api'
import { useEffect, useState } from 'react'

import { processingSteps } from './data'
import { ExportSection } from './ExportSection'
import { FeaturesSection } from './FeaturesSection'
import { FloatingUploadLink } from './FloatingUploadLink'
import { Footer } from './Footer'
import { HeroSection } from './HeroSection'
import { Navbar } from './Navbar'
import { ProcessingSection } from './ProcessingSection'
import { ResultsSection } from './ResultsSection'
import { UploadSection } from './UploadSection'

export function CaptionAIPage() {
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null)

  const [videoUrl, setVideoUrl] = useState<string | null>(null)

  const [processingProgress, setProcessingProgress] = useState<number[]>(
    () => processingSteps.map(() => 0)
  )

  const [loading, setLoading] = useState(false)

  const [backendResult, setBackendResult] = useState<any>(null)

  /*
   * Create a local preview URL whenever the user selects a video.
   */
  useEffect(() => {
    if (!selectedVideo) {
      setVideoUrl(null)
      return
    }

    const nextVideoUrl = URL.createObjectURL(selectedVideo)

    setVideoUrl(nextVideoUrl)

    return () => {
      URL.revokeObjectURL(nextVideoUrl)
    }
  }, [selectedVideo])

  /*
   * Animate processing progress while the backend is working.
   *
   * The progress deliberately stops before 100%.
   * It reaches 100% only when the real backend response arrives.
   */
  useEffect(() => {
    if (!loading) {
      return
    }

    const intervalId = window.setInterval(() => {
      setProcessingProgress((currentProgress) =>
        currentProgress.map((progress, index) => {
          /*
           * Different maximum values make the processing pipeline
           * look sequential instead of every card moving identically.
           */
          const maximumProgress = [100, 96, 88, 72][index] ?? 90

          if (progress >= maximumProgress) {
            return progress
          }

          /*
           * Earlier steps move slightly faster.
           */
          const increment = Math.max(
            1,
            Math.round(Math.random() * (4 - index) + 1)
          )

          return Math.min(
            progress + increment,
            maximumProgress
          )
        })
      )
    }, 500)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [loading])

  /*
   * Upload video and wait for the real backend response.
   */
  const uploadVideo = async (file: File) => {
    console.log('UPLOAD STARTED')

    /*
     * Reset previous results and processing state.
     */
    setBackendResult(null)

    setProcessingProgress(
      processingSteps.map(() => 0)
    )

    setLoading(true)

    /*
     * Wait for React to render ProcessingSection,
     * then automatically scroll to it.
     */
    window.setTimeout(() => {
      document
        .getElementById('processing')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    }, 150)

    try {
      const formData = new FormData()

      formData.append('file', file)

      const response = await api.post(
        '/upload',
        formData
      )

      console.log(
        JSON.stringify(response.data, null, 2)
      )

      /*
       * Real backend processing has completed.
       */
      setProcessingProgress(
        processingSteps.map(() => 100)
      )

      /*
       * Give the user a brief moment to see 100% completion.
       */
      await new Promise((resolve) =>
        window.setTimeout(resolve, 700)
      )

      setBackendResult(response.data)

      setLoading(false)

      /*
       * Wait for ResultsSection to render,
       * then automatically scroll to it.
       */
      window.setTimeout(() => {
        document
          .getElementById('demo')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
      }, 200)
    } catch (error) {
      console.error('UPLOAD ERROR:', error)

      setLoading(false)
    }
  }

  /*
   * Merge current progress values with the UI step definitions.
   */
  const displayedProcessingSteps = processingSteps.map(
    (step, index) => ({
      ...step,
      progress:
        processingProgress[index] ?? step.progress,
    })
  )

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFAFC] text-[#111827]">
      <Navbar />

      <HeroSection
        onUploadClick={() => {
          const input = document.getElementById(
            'video-upload'
          ) as HTMLInputElement | null

          input?.click()
        }}
      />

      <UploadSection
        selectedVideo={selectedVideo}
        onVideoSelect={(file) => {
          console.log(
            'FILE SELECTED:',
            file.name
          )

          setSelectedVideo(file)

          uploadVideo(file)
        }}
      />

      {/* Show only while real backend processing is happening */}
      {loading && (
        <ProcessingSection
          steps={displayedProcessingSteps}
        />
      )}

      {/* Show only after the backend successfully returns results */}
      {backendResult && !loading && (
        <ResultsSection
          videoUrl={videoUrl}
          filename={selectedVideo?.name ?? null}
          results={backendResult}
        />
      )}

      <ExportSection results={backendResult} />

      <FeaturesSection />

      <Footer />

      <FloatingUploadLink />
    </main>
  )
}
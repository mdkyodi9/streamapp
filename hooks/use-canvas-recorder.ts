"use client"

import { useCallback, useRef } from "react"

export function useCanvasRecorder() {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = useCallback(
    (
      canvas: HTMLCanvasElement,
      options: {
        duration: number
        fps: number
        onProgress?: (progress: number) => void
        onComplete?: (blob: Blob) => void
      },
    ) => {
      try {
        const stream = canvas.captureStream(options.fps)

        // Check for supported MIME types
        const mimeTypes = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"]

        let selectedMimeType = "video/webm"
        for (const mimeType of mimeTypes) {
          if (MediaRecorder.isTypeSupported(mimeType)) {
            selectedMimeType = mimeType
            break
          }
        }

        const mediaRecorder = new MediaRecorder(stream, {
          mimeType: selectedMimeType,
        })

        chunksRef.current = []
        mediaRecorderRef.current = mediaRecorder

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunksRef.current.push(event.data)
          }
        }

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: selectedMimeType })
          options.onComplete?.(blob)
        }

        mediaRecorder.start()

        // Progress tracking
        const startTime = Date.now()
        const progressInterval = setInterval(() => {
          const elapsed = Date.now() - startTime
          const progress = Math.min((elapsed / (options.duration * 1000)) * 100, 100)
          options.onProgress?.(progress)

          if (progress >= 100) {
            clearInterval(progressInterval)
            if (mediaRecorder.state === "recording") {
              mediaRecorder.stop()
            }
          }
        }, 100)

        // Auto-stop after duration
        setTimeout(() => {
          if (mediaRecorder.state === "recording") {
            mediaRecorder.stop()
          }
          clearInterval(progressInterval)
        }, options.duration * 1000)
      } catch (error) {
        console.error("Recording error:", error)
        options.onComplete?.(new Blob())
      }
    },
    [],
  )

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop()
    }
  }, [])

  const downloadBlob = useCallback((blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.style.display = "none"

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }, [])

  return { startRecording, stopRecording, downloadBlob }
}

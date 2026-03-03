import { useEffect, useRef, useState } from 'react'
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'
import type { EnhancerTraits, FacePoint, RGB } from '../types/wazak'
import { drawLipTint, smoothLandmarks } from '../utils/lipMask'

type TryOnCameraModalProps = {
  open: boolean
  onClose: () => void
  tint: RGB
  finish: EnhancerTraits
  finalHex: string
  onDownloadRecipe: () => void
}

const TARGET_FPS = 24
const DETECT_INTERVAL_MS = 1000 / TARGET_FPS

export function TryOnCameraModal({
  open,
  onClose,
  tint,
  finish,
  finalHex,
  onDownloadRecipe,
}: TryOnCameraModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const faceLandmarkerRef = useRef<FaceLandmarker | null>(null)
  const animationRef = useRef<number | null>(null)
  const lastDetectTimeRef = useRef(0)
  const smoothedLandmarksRef = useRef<FacePoint[] | null>(null)
  const [status, setStatus] = useState('카메라를 준비 중이에요...')

  useEffect(() => {
    if (!open) {
      return
    }

    let mounted = true

    const setup = async () => {
      try {
        setStatus('카메라 권한을 확인 중이에요...')

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })

        if (!mounted) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }

        streamRef.current = stream

        if (!videoRef.current) {
          return
        }

        videoRef.current.srcObject = stream
        await videoRef.current.play()

        setStatus('입술을 인식하는 중이에요...')

        const filesetResolver = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm',
        )
        const landmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
          },
          runningMode: 'VIDEO',
          numFaces: 1,
        })

        if (!mounted) {
          landmarker.close()
          return
        }

        faceLandmarkerRef.current = landmarker
        setStatus('현재 레시피 색상을 실시간으로 적용 중')

        const tick = (time: number) => {
          if (!videoRef.current || !canvasRef.current) {
            animationRef.current = requestAnimationFrame(tick)
            return
          }

          const video = videoRef.current
          const canvas = canvasRef.current
          const width = video.videoWidth
          const height = video.videoHeight

          if (!width || !height) {
            animationRef.current = requestAnimationFrame(tick)
            return
          }

          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width
            canvas.height = height
          }

          const ctx = canvas.getContext('2d')
          if (!ctx) {
            animationRef.current = requestAnimationFrame(tick)
            return
          }

          ctx.clearRect(0, 0, width, height)
          ctx.drawImage(video, 0, 0, width, height)

          if (time - lastDetectTimeRef.current >= DETECT_INTERVAL_MS) {
            const results = faceLandmarkerRef.current?.detectForVideo(video, performance.now())
            const face = results?.faceLandmarks?.[0]

            if (face) {
              smoothedLandmarksRef.current = smoothLandmarks(
                smoothedLandmarksRef.current,
                face,
                0.66,
              )
            }

            lastDetectTimeRef.current = time
          }

          if (smoothedLandmarksRef.current) {
            drawLipTint(ctx, smoothedLandmarksRef.current, width, height, tint, finish)
          }

          animationRef.current = requestAnimationFrame(tick)
        }

        animationRef.current = requestAnimationFrame(tick)
      } catch (_error) {
        setStatus('카메라 실행 실패: 브라우저 권한과 HTTPS 환경을 확인해주세요.')
      }
    }

    setup()

    return () => {
      mounted = false
      lastDetectTimeRef.current = 0
      smoothedLandmarksRef.current = null

      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }

      if (faceLandmarkerRef.current) {
        faceLandmarkerRef.current.close()
        faceLandmarkerRef.current = null
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null
      }
    }
  }, [open, tint, finish])

  if (!open) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-[99] grid place-items-center bg-[rgba(15,16,20,0.66)] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Lip color try-on camera"
    >
      <div className="w-full max-w-[760px] rounded-2xl border border-[#292e3a] bg-[#11151f] p-4 text-[#e7e8ec]">
        <div className="flex items-center justify-between">
          <strong>Try On Camera</strong>
          <button
            type="button"
            className="min-h-[38px] cursor-pointer rounded-md border border-[#434857] bg-[#1a202d] px-3 text-[#ecedf0]"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <p className="my-2 text-[#b7bbca]">
          Current shade <em className="not-italic text-white">{finalHex}</em>
        </p>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#2e323f] bg-[#07090f]">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-0"
          />
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <p className="mb-0 mt-3 text-[0.94rem] text-[#b9beca]">{status}</p>
        <div className="mt-3 flex justify-end gap-2">
          <button
            type="button"
            onClick={onDownloadRecipe}
            className="min-h-[38px] cursor-pointer rounded-md border border-[#87d6cf] bg-[#87d6cf] px-3 text-[#0f1f23]"
          >
            Download Recipe JSON
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] cursor-pointer rounded-md border border-[#434857] bg-[#1a202d] px-3 text-[#ecedf0]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

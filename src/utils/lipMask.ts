import type { EnhancerTraits, FacePoint, RGB } from '../types/wazak'
import { clamp } from './colorMix'

const OUTER_LIP_INDICES = [
  61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 308, 324, 318, 402, 317, 14, 87, 178, 88,
  95, 78,
]

const INNER_LIP_INDICES = [
  78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95,
]

const startPath = (
  ctx: CanvasRenderingContext2D,
  points: FacePoint[],
  width: number,
  height: number,
) => {
  points.forEach((point, index) => {
    const x = point.x * width
    const y = point.y * height
    if (index === 0) {
      ctx.moveTo(x, y)
      return
    }
    ctx.lineTo(x, y)
  })
  ctx.closePath()
}

export const smoothLandmarks = (
  previous: FacePoint[] | null,
  current: FacePoint[],
  smoothing = 0.62,
): FacePoint[] => {
  if (!previous || previous.length !== current.length) {
    return current
  }

  const next = current.map((point, index) => {
    const prev = previous[index]

    return {
      x: prev.x * smoothing + point.x * (1 - smoothing),
      y: prev.y * smoothing + point.y * (1 - smoothing),
      z: prev.z !== undefined && point.z !== undefined ? prev.z * smoothing + point.z * (1 - smoothing) : point.z,
    }
  })

  return next
}

export const drawLipTint = (
  ctx: CanvasRenderingContext2D,
  landmarks: FacePoint[],
  width: number,
  height: number,
  tint: RGB,
  finish: EnhancerTraits,
) => {
  const outer = OUTER_LIP_INDICES.map((index) => landmarks[index]).filter(Boolean)
  const inner = INNER_LIP_INDICES.map((index) => landmarks[index]).filter(Boolean)

  if (outer.length < 6 || inner.length < 6) {
    return
  }

  ctx.save()
  ctx.beginPath()
  startPath(ctx, outer, width, height)
  ctx.clip()

  ctx.globalCompositeOperation = finish.matte > 0.55 ? 'multiply' : 'screen'
  ctx.globalAlpha = clamp(0.26 + finish.shine * 0.18 - finish.matte * 0.1, 0.14, 0.5)
  ctx.fillStyle = `rgb(${Math.round(tint.r)}, ${Math.round(tint.g)}, ${Math.round(tint.b)})`
  ctx.fillRect(0, 0, width, height)

  if (finish.shine > 0.25 || finish.sparkle > 0.3) {
    const highlight = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      4,
      width * 0.48,
      height * 0.38,
      width * 0.18,
    )

    highlight.addColorStop(0, `rgba(255,255,255,${0.12 + finish.shine * 0.15})`)
    highlight.addColorStop(1, 'rgba(255,255,255,0)')

    ctx.globalCompositeOperation = 'lighter'
    ctx.globalAlpha = clamp(0.15 + finish.sparkle * 0.15, 0.12, 0.34)
    ctx.fillStyle = highlight
    ctx.fillRect(0, 0, width, height)

    if (finish.sparkle > 0.55) {
      ctx.globalCompositeOperation = 'screen'
      ctx.globalAlpha = clamp(0.06 + finish.sparkle * 0.08, 0.06, 0.16)

      const specks = [
        [0.42, 0.56],
        [0.57, 0.52],
        [0.5, 0.62],
        [0.63, 0.6],
      ]

      for (const [xRatio, yRatio] of specks) {
        const glint = ctx.createRadialGradient(
          width * xRatio,
          height * yRatio,
          1,
          width * xRatio,
          height * yRatio,
          width * 0.015,
        )
        glint.addColorStop(0, 'rgba(255,255,255,0.95)')
        glint.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = glint
        ctx.fillRect(0, 0, width, height)
      }
    }
  }

  ctx.restore()

  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  ctx.beginPath()
  startPath(ctx, inner, width, height)
  ctx.fill()
  ctx.restore()
}

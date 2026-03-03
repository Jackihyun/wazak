import type { Bead, EnhancerTraits, RGB } from '../types/wazak'

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export const hexToRgb = (hex: string): RGB => {
  const clean = hex.replace('#', '')
  const parsed = Number.parseInt(clean, 16)

  return {
    r: (parsed >> 16) & 255,
    g: (parsed >> 8) & 255,
    b: parsed & 255,
  }
}

export const rgbToHex = ({ r, g, b }: RGB) => {
  const toHex = (value: number) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

const sRgbToLinear = (value: number) => {
  const normalized = value / 255
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4
}

const linearToSrgb = (value: number) => {
  const mapped = value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055
  return clamp(mapped * 255, 0, 255)
}

export const toRgba = (rgb: RGB, alpha: number) =>
  `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)}, ${alpha})`

export const mixCoreColor = (entries: { bead: Bead; count: number }[]): RGB => {
  const total = entries.reduce((acc, entry) => acc + entry.count, 0)
  if (!total) {
    return hexToRgb('#D7D7D7')
  }

  let linearR = 0
  let linearG = 0
  let linearB = 0

  for (const entry of entries) {
    const weight = entry.count / total
    const color = hexToRgb(entry.bead.hex)

    linearR += sRgbToLinear(color.r) * weight
    linearG += sRgbToLinear(color.g) * weight
    linearB += sRgbToLinear(color.b) * weight
  }

  return {
    r: linearToSrgb(linearR),
    g: linearToSrgb(linearG),
    b: linearToSrgb(linearB),
  }
}

export const applyEnhancers = (base: RGB, entries: { bead: Bead; count: number }[]) => {
  const total = entries.reduce((acc, entry) => acc + entry.count, 0)

  let finish: EnhancerTraits = { shine: 0.2, sparkle: 0.15, matte: 0.1, brighten: 0 }
  let mixed = { ...base }

  if (total === 0) {
    return { color: mixed, finish }
  }

  for (const entry of entries) {
    const weight = entry.count / total
    const color = hexToRgb(entry.bead.hex)
    const traits = entry.bead.traits ?? { shine: 0, sparkle: 0, matte: 0, brighten: 0 }

    finish = {
      shine: finish.shine + traits.shine * weight,
      sparkle: finish.sparkle + traits.sparkle * weight,
      matte: finish.matte + traits.matte * weight,
      brighten: finish.brighten + traits.brighten * weight,
    }

    const blendRatio = clamp(0.08 + traits.shine * 0.06 + traits.matte * 0.03, 0.04, 0.2)

    mixed = {
      r: mixed.r * (1 - blendRatio) + color.r * blendRatio,
      g: mixed.g * (1 - blendRatio) + color.g * blendRatio,
      b: mixed.b * (1 - blendRatio) + color.b * blendRatio,
    }
  }

  const brightness = finish.brighten * 255
  mixed = {
    r: clamp(mixed.r + brightness, 0, 255),
    g: clamp(mixed.g + brightness, 0, 255),
    b: clamp(mixed.b + brightness, 0, 255),
  }

  finish = {
    shine: clamp(finish.shine, 0, 1),
    sparkle: clamp(finish.sparkle, 0, 1),
    matte: clamp(finish.matte, 0, 1),
    brighten: clamp(finish.brighten, -0.2, 0.2),
  }

  return { color: mixed, finish }
}

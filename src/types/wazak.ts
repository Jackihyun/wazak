export type BeadType = 'core' | 'enhancer'

export type RGB = {
  r: number
  g: number
  b: number
}

export type EnhancerTraits = {
  shine: number
  sparkle: number
  matte: number
  brighten: number
}

export type Bead = {
  id: string
  label: string
  type: BeadType
  hex: string
  recommended?: boolean
  traits?: EnhancerTraits
}

export type Tab = 'beads' | 'keyring' | 'hotpicks'

export type FacePoint = {
  x: number
  y: number
  z?: number
}

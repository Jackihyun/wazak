import type { Bead, Tab } from '../types/wazak'

export const TUBE_SLOTS = 10

export const CORE_BEADS: Bead[] = [
  { id: 'core-ruby', label: 'Ruby Red', type: 'core', hex: '#C33D2D', recommended: true },
  { id: 'core-pink', label: 'Rose Pink', type: 'core', hex: '#D887A1', recommended: true },
  { id: 'core-coral', label: 'Coral Orange', type: 'core', hex: '#C95A2D', recommended: true },
  { id: 'core-nude', label: 'Warm Nude', type: 'core', hex: '#CCA18E' },
  { id: 'core-plum', label: 'Plum Violet', type: 'core', hex: '#8E4A8D' },
  { id: 'core-cocoa', label: 'Cocoa Brown', type: 'core', hex: '#7C4F46' },
]

export const ENHANCER_BEADS: Bead[] = [
  {
    id: 'enh-pearl',
    label: 'Pearl White',
    type: 'enhancer',
    hex: '#E9E8E3',
    traits: { shine: 0.88, sparkle: 0.82, matte: 0, brighten: 0.11 },
  },
  {
    id: 'enh-champagne',
    label: 'Champagne Glow',
    type: 'enhancer',
    hex: '#E4DCCB',
    traits: { shine: 0.9, sparkle: 0.76, matte: 0, brighten: 0.13 },
  },
  {
    id: 'enh-lilac',
    label: 'Lilac Spark',
    type: 'enhancer',
    hex: '#D7D0E2',
    traits: { shine: 0.78, sparkle: 0.92, matte: 0, brighten: 0.08 },
  },
  {
    id: 'enh-rose',
    label: 'Rose Sheen',
    type: 'enhancer',
    hex: '#E4D7DB',
    traits: { shine: 0.92, sparkle: 0.68, matte: 0, brighten: 0.1 },
  },
  {
    id: 'enh-mattewhite',
    label: 'Velvet White',
    type: 'enhancer',
    hex: '#D8D8D8',
    traits: { shine: 0.05, sparkle: 0, matte: 0.85, brighten: 0.03 },
  },
  {
    id: 'enh-mattegray',
    label: 'Smoke Gray',
    type: 'enhancer',
    hex: '#8F9296',
    traits: { shine: 0.05, sparkle: 0, matte: 0.95, brighten: -0.04 },
  },
  {
    id: 'enh-matteblack',
    label: 'Ink Black',
    type: 'enhancer',
    hex: '#2A2B2D',
    traits: { shine: 0, sparkle: 0, matte: 1, brighten: -0.1 },
  },
]

export const ALL_BEADS = [...CORE_BEADS, ...ENHANCER_BEADS]

export const TABS: { id: Tab; label: string }[] = [
  { id: 'beads', label: 'WAZAK Beads' },
  { id: 'keyring', label: 'Keyring' },
  { id: 'hotpicks', label: 'Hot Picks' },
]

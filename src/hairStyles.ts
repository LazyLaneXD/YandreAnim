import type { HairStyle } from './types'

export const hairStyles: { id: HairStyle; name: string; group: 'Boy' | 'Girl' }[] = [
  { id: 'buzzcut', name: 'Buzzcut', group: 'Boy' },
  { id: 'messy', name: 'Short Messy', group: 'Boy' },
  { id: 'spiky', name: 'Spiky', group: 'Boy' },
  { id: 'curtain', name: 'Curtain Bangs', group: 'Boy' },
  { id: 'sidepart', name: 'Side Part', group: 'Boy' },
  { id: 'curly', name: 'Curly Crop', group: 'Boy' },
  { id: 'undercut', name: 'Undercut', group: 'Boy' },
  { id: 'straight', name: 'Long Straight', group: 'Girl' },
  { id: 'wavy', name: 'Wavy Shoulder-Length', group: 'Girl' },
  { id: 'bob', name: 'Bob with Bangs', group: 'Girl' },
  { id: 'twintails', name: 'Twin Tails', group: 'Girl' },
  { id: 'ponytail', name: 'High Ponytail', group: 'Girl' },
  { id: 'bun', name: 'Messy Bun', group: 'Girl' },
  { id: 'wolf', name: 'Wolf Cut', group: 'Girl' },
  { id: 'braids', name: 'Braids', group: 'Girl' },
]

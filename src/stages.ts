import type { Stage } from './types'

export const defaultStages: Stage[] = [
  { name: 'Disgusted', label: 'Not a fan', color: '#e5e9ec', particle: '🤢' },
  { name: 'Neutral', label: 'Just chilling', color: '#e8eef0', particle: '·' },
  { name: 'Okay', label: 'A little curious', color: '#f1eded', particle: '✦' },
  { name: 'Alright', label: 'Feeling good', color: '#f8e9ed', particle: '✨' },
  { name: 'Love', label: 'Heart eyes', color: '#fbe1e9', particle: '❤️' },
  { name: 'Lovesick', label: 'Head over heels', color: '#fbd9e4', particle: '💕' },
  { name: 'Obsessed', label: 'Can’t stop thinking', color: '#f9cedc', particle: '💘' },
  { name: 'Really Obsessed', label: 'Down bad!', color: '#f5bbcD', particle: '❤️‍🔥' },
]

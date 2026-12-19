export type HairStyle = 'buzzcut' | 'messy' | 'spiky' | 'curtain' | 'sidepart' | 'curly' | 'undercut' | 'straight' | 'wavy' | 'bob' | 'twintails' | 'ponytail' | 'bun' | 'wolf' | 'braids'
export type Outfit = 'jacket' | 'jersey' | 'hoodie' | 'preppy'
export type Accessory = 'glasses' | 'septum' | 'clip' | 'blush' | 'necklace'

export interface Character {
  skin: string
  eyes: string
  hair: string
  hairStyle: HairStyle
  outfit: Outfit
  accent: string
  accessories: Accessory[]
}

export interface Stage {
  name: string
  label: string
  color: string
  particle: string
}

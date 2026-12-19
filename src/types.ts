export type HairStyle = 'buzzcut' | 'messy' | 'spiky' | 'curtain' | 'sidepart' | 'curly' | 'undercut' | 'straight' | 'wavy' | 'bob' | 'twintails' | 'ponytail' | 'bun' | 'wolf' | 'braids'
  | 'long-messy' | 'shaggy' | 'quiff' | 'pompadour' | 'mohawk' | 'fauxhawk' | 'crew' | 'fringe' | 'bowl' | 'slicked' | 'afro' | 'waves' | 'mullet' | 'man-bun' | 'swept' | 'textured'
  | 'lob' | 'pixie' | 'hime' | 'side-braid' | 'space-buns' | 'low-ponytail' | 'side-ponytail' | 'pigtails' | 'long-curly' | 'long-wavy' | 'layered' | 'shag' | 'blunt-bangs' | 'side-bangs' | 'half-up' | 'top-knot'
  | 'tousled-fringe' | 'choppy-bangs' | 'emo-sweep' | 'messy-curtains' | 'layered-mop' | 'bedhead' | 'messy-mullet' | 'surfer-shag' | 'curly-fringe' | 'wispy-bangs' | 'windswept' | 'long-fringe' | 'messy-undercut'
  | 'messy-bob' | 'messy-wolf' | 'curtain-shag' | 'tousled-waves' | 'messy-pixie' | 'messy-side-fringe' | 'messy-ponytail' | 'messy-space-buns' | 'choppy-long-bangs'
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

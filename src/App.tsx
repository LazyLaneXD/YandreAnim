import { useEffect, useState } from 'react'
import { CharacterCustomizer } from './CharacterCustomizer'
import { CharacterPreview } from './CharacterPreview'
import { EmotionStage } from './EmotionStage'
import { hairStyles } from './hairStyles'
import { outfits } from './outfits'
import type { Accessory, Character } from './types'
import './App.css'

const storageKey = 'yandreanim-characters-v1'
const defaults: [Character, Character] = [
  { skin: '#f3c7ac', eyes: '#644333', hair: '#624536', hairStyle: 'messy', outfit: 'jacket', accent: '#d67886', accessories: ['blush'] },
  { skin: '#f9d9c5', eyes: '#7b9b72', hair: '#29272a', hairStyle: 'twintails', outfit: 'preppy', accent: '#729bb4', accessories: ['blush', 'clip'] },
]
const validAccessories: Accessory[] = ['glasses', 'septum', 'clip', 'blush', 'necklace']

function isCharacter(value: unknown): value is Character {
  if (!value || typeof value !== 'object') return false
  const c = value as Record<string, unknown>
  return ['skin', 'eyes', 'hair', 'accent'].every(key => typeof c[key] === 'string' && /^#[0-9a-f]{6}$/i.test(c[key] as string))
    && hairStyles.some(style => style.id === c.hairStyle) && outfits.some(outfit => outfit.id === c.outfit)
    && Array.isArray(c.accessories) && c.accessories.every(item => validAccessories.includes(item))
}

function initialCharacters(): [Character, Character] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (Array.isArray(saved) && saved.length === 2 && isCharacter(saved[0]) && isCharacter(saved[1])) return [saved[0], saved[1]]
  } catch {
    // Storage may be unavailable or contain an older invalid design.
  }
  return defaults
}

function App() {
  const [characters, setCharacters] = useState<[Character, Character]>(initialCharacters)
  const [active, setActive] = useState(0)
  const [showStage, setShowStage] = useState(false)
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(characters)) } catch { /* The studio still works without storage. */ }
  }, [characters])
  const navigate = (stage: boolean) => {
    setShowStage(stage)
    window.setTimeout(() => document.getElementById(stage ? 'stage' : 'creator')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 20)
  }
  return <div className="app-shell">
    <header className="site-header"><a className="brand" href="#top"><span className="brand-mark">♡</span> YandreAnim<span className="brand-period">.</span></a><div className="header-right"><span className="header-note">A LITTLE STUDIO FOR BIG FEELINGS</span><button type="button" className="header-button" onClick={() => navigate(false)}>Start creating <span>↗</span></button></div></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="hero-tag"><span>✦</span> YOUR FEELINGS, ANIMATED</div><h1>A little love.<br/><em>A lot</em> of feelings<span className="pink-dot">.</span></h1><p>Create your characters, turn up the affection, and watch a tiny love story unfold.</p><div className="hero-actions"><button type="button" className="primary-button" onClick={() => navigate(false)}>Create Your Animation <span>↗</span></button><span className="hero-action-note"><span>✳</span> No drawing skills needed!</span></div><div className="hero-bottom"><div className="mini-avatars"><span>☺</span><span>♡</span><span>✿</span></div><span>MADE FOR THE DAYDREAMERS <strong>✦</strong></span></div></div><div className="hero-art" aria-hidden="true"><div className="hero-art-card"><span className="art-label">A LITTLE PREVIEW <span>✳</span></span><div className="hero-blob"/><div className="hero-bubble"><CharacterPreview character={characters[1]} emotion={3}/></div><span className="hero-float-heart">♥</span><span className="hero-star">✦</span><div className="hero-character"><CharacterPreview character={characters[0]} emotion={4}/></div><span className="hero-sticker">OH,<br/>THE<br/>FEELS!</span><div className="art-bottom">IT STARTS WITH A LITTLE CRUSH <span>♡</span></div></div><span className="art-doodle">✳</span></div></section>
      <div className="marquee" aria-hidden="true"><span>CREATE YOUR CHARACTERS</span><b>✳</b><span>PICK A FEELING</span><b>✳</b><span>LET THE STORY UNFOLD</span><b>✳</b><span>CREATE YOUR CHARACTERS</span><b>✳</b><span>MADE WITH LOVE</span></div>
      {showStage ? <EmotionStage characters={characters} onCustomize={() => navigate(false)}/> : <CharacterCustomizer characters={characters} active={active} onActiveChange={setActive} onChange={character => setCharacters(current => active === 0 ? [character, current[1]] : [current[0], character])} onCreate={() => navigate(true)}/>}
    </main>
    <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">♡</span> YandreAnim<span className="brand-period">.</span></a><span>A LITTLE SPACE FOR BIG FEELINGS. ♡</span><button type="button" onClick={() => { if (window.confirm('Reset both characters to their original designs?')) { setCharacters(defaults); setActive(0); navigate(false) } }}>Reset characters ↺</button></footer>
  </div>
}

export default App

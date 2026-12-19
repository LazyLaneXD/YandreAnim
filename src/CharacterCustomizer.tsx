import { useState } from 'react'
import { CharacterPreview } from './CharacterPreview'
import { hairStyles } from './hairStyles'
import { outfits } from './outfits'
import type { Accessory, Character } from './types'

const palettes = {
  skin: ['#f9d9c5', '#f3c7ac', '#e9b08f', '#d79772', '#b97753', '#8d563d', '#633c30'],
  eyes: ['#644333', '#8a7950', '#6b9dbc', '#7b9b72', '#9ca7a9', '#c28a49', '#9d83b6', '#d78ba1'],
  hair: ['#29272a', '#624536', '#a16b4b', '#e7c780', '#c7754f', '#c7c9cb', '#e9a6b8', '#87b5d1', '#a591c1', '#a5cdb6', '#b84b52', '#ff4fa3', '#d62dff', '#7048e8', '#2368e8', '#00bcd4', '#16b88a', '#8bdc36', '#ff9b27', '#ff4655'],
}

function ColorPicker({ label, colors, value, onChange }: { label: string; colors: string[]; value: string; onChange: (value: string) => void }) {
  return <div className="field"><div className="field-heading"><span>{label}</span><span className="field-hint">Pick a shade</span></div><div className="swatches">
    {colors.map(color => <button key={color} type="button" className={`swatch ${value.toLowerCase() === color ? 'selected' : ''}`} style={{ background: color }} onClick={() => onChange(color)} aria-label={`${label} ${color}`} aria-pressed={value.toLowerCase() === color}/>)}
    <label className="custom-swatch" title={`Custom ${label}`}><span>＋</span><input type="color" value={value} onChange={event => onChange(event.target.value)} aria-label={`Custom ${label}`}/></label>
  </div></div>
}

const accessoryOptions: { id: Accessory; label: string; icon: string }[] = [
  { id: 'glasses', label: 'Glasses', icon: '◎' }, { id: 'septum', label: 'Septum ring', icon: '◡' },
  { id: 'clip', label: 'Hair clip', icon: '✳' }, { id: 'blush', label: 'Blush', icon: '♡' },
  { id: 'necklace', label: 'Necklace', icon: '◇' },
]

export function CharacterCustomizer({ characters, active, onActiveChange, onChange, onCreate }: {
  characters: [Character, Character]; active: number; onActiveChange: (index: number) => void
  onChange: (character: Character) => void; onCreate: () => void
}) {
  const [filter, setFilter] = useState<'All' | 'Boy' | 'Girl'>('All')
  const c = characters[active]
  const update = (patch: Partial<Character>) => onChange({ ...c, ...patch })
  return <section className="creator" id="creator">
    <div className="section-heading"><div><div className="eyebrow"><span>✦</span> THE CHARACTER STUDIO</div><h2>Let’s make it personal<span className="pink-dot">.</span></h2><p>Two characters, one very big feeling. Make them yours.</p></div><div className="step-counter"><span>01</span> / 02</div></div>
    <div className="creator-layout">
      <div className="customizer-card">
        <div className="character-tabs" role="tablist" aria-label="Choose character">
          {['The Thinker', 'In the Bubble'].map((name, index) => <button type="button" role="tab" aria-selected={active === index} key={name} onClick={() => onActiveChange(index)} className={active === index ? 'active' : ''}><span className="tab-number">0{index + 1}</span><span><small>CHARACTER {index + 1}</small>{name}</span></button>)}
        </div>
        <div className="customizer-content">
          <div className="form-intro"><div><h3>Make them, them.</h3><p>The little details make all the difference.</p></div><span>✳</span></div>
          <ColorPicker label="Skin tone" colors={palettes.skin} value={c.skin} onChange={skin => update({ skin })}/>
          <ColorPicker label="Eye color" colors={palettes.eyes} value={c.eyes} onChange={eyes => update({ eyes })}/>
          <div className="field"><div className="field-heading"><span>Hair style</span><div className="filter-group" aria-label="Filter hair styles">{(['All', 'Boy', 'Girl'] as const).map(item => <button type="button" key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="hair-grid">{hairStyles.filter(style => filter === 'All' || style.group === filter).map(style => <button type="button" key={style.id} className={`choice ${c.hairStyle === style.id ? 'selected' : ''}`} onClick={() => update({ hairStyle: style.id })} aria-pressed={c.hairStyle === style.id}>{style.name}</button>)}</div></div>
          <ColorPicker label="Hair color" colors={palettes.hair} value={c.hair} onChange={hair => update({ hair })}/>
          <div className="field"><div className="field-heading"><span>Outfit</span><span className="field-hint">Dress the part</span></div><div className="outfit-grid">{outfits.map(outfit => <button type="button" key={outfit.id} className={`outfit-choice ${c.outfit === outfit.id ? 'selected' : ''}`} onClick={() => update({ outfit: outfit.id })} aria-pressed={c.outfit === outfit.id}><span>{outfit.icon}</span>{outfit.name}</button>)}</div></div>
          {c.outfit === 'jersey' && <ColorPicker label="Jersey accent" colors={['#d67886', '#729bb4', '#91a781', '#e0b56d', '#514a61']} value={c.accent} onChange={accent => update({ accent })}/>}
          <div className="field last-field"><div className="field-heading"><span>Finishing touches</span><span className="field-hint">Optional, but cute</span></div><div className="accessory-grid">{accessoryOptions.map(item => <button type="button" key={item.id} className={`choice ${c.accessories.includes(item.id) ? 'selected' : ''}`} aria-pressed={c.accessories.includes(item.id)} onClick={() => update({ accessories: c.accessories.includes(item.id) ? c.accessories.filter(a => a !== item.id) : [...c.accessories, item.id] })}><span>{item.icon}</span> {item.label}</button>)}</div></div>
        </div>
      </div>
      <aside className="preview-column"><div className="preview-card"><div className="preview-top"><span>LIVE PREVIEW</span><span className="live-dot">●</span></div><div className="preview-art"><span className="preview-spark spark-one">✳</span><span className="preview-spark spark-two">✦</span><div className="preview-circle"><CharacterPreview character={c}/></div><span className="preview-heart">♡</span></div><div className="preview-caption"><div><strong>Character 0{active + 1}</strong><span>{active === 0 ? 'The Thinker' : 'The Person in the Bubble'}</span></div><span className="preview-caption-icon">✿</span></div></div><p className="preview-note"><span>✦</span> Looking good! Switch tabs to customize your other character.</p><button className="primary-button create-button" type="button" onClick={onCreate}>Create Your Animation <span>↗</span></button><p className="saved-note">♡ &nbsp; Your characters are saved automatically</p></aside>
    </div>
  </section>
}

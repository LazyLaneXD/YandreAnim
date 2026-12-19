import { useEffect, useRef, useState } from 'react'
import { CharacterPreview } from './CharacterPreview'
import { defaultStages } from './stages'
import type { Character, Stage } from './types'

export function EmotionStage({ characters, onCustomize }: { characters: [Character, Character]; onCustomize: () => void }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [editing, setEditing] = useState(false)
  const [showLabels, setShowLabels] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState('')
  const stageRef = useRef<HTMLDivElement>(null)
  const [stages, setStages] = useState<Stage[]>(() => defaultStages.map(stage => ({ ...stage })))
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % defaultStages.length), 2200)
    return () => window.clearInterval(timer)
  }, [playing])
  useEffect(() => {
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === stageRef.current)
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])
  const toggleFullscreen = async () => {
    setFullscreenError('')
    try {
      if (document.fullscreenElement === stageRef.current) await document.exitFullscreen()
      else if (stageRef.current?.requestFullscreen) await stageRef.current.requestFullscreen()
      else setFullscreenError('Fullscreen is not supported by this browser.')
    } catch {
      setFullscreenError('Unable to change fullscreen mode. Please try again.')
    }
  }
  const stage = stages[index]
  return <section className="stage-section" id="stage">
    <div className="section-heading"><div><div className="eyebrow"><span>✦</span> YOUR LITTLE LOVE STORY</div><h2>Feel all the feelings<span className="pink-dot">.</span></h2><p>Slide through the stages and watch your story come to life.</p></div><div className="step-counter"><span>02</span> / 02</div></div>
    <div className="stage-card" ref={stageRef}>
      <div className={`stage-canvas stage-${index}`} style={{ backgroundColor: stage.color }}>
        <div className="stage-topline"><span>✳ &nbsp; THE EMOTION STAGE</span><div className="stage-actions"><button type="button" className="play-button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause animation' : 'Play animation'}>{playing ? 'Ⅱ' : '▶'}</button><button type="button" className="fullscreen-button" onClick={toggleFullscreen} aria-pressed={fullscreen}>{fullscreen ? 'Exit fullscreen' : 'Fullscreen'}</button></div></div>
        <div className="stage-grid" aria-hidden="true"/>
        <div className="stage-pill"><span>✦</span> {stage.name}</div>
        <div className="thought-dots" aria-hidden="true"><i/><i/><i/></div>
        <div className="thought-cloud"><div className="cloud-inner"><CharacterPreview character={characters[1]}/></div><span className="cloud-sparkle">✦</span></div>
        <div className={`thinker ${index === 0 || index === 7 ? 'shiver' : index >= 4 ? 'heartbeat' : ''}`}><CharacterPreview character={characters[0]} emotion={index}/></div>
        {stage.particle !== '·' && <div className={`particles ${index === 7 ? 'fast' : ''}`} aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <span key={i} style={{ left: `${18 + i * 11}%`, animationDelay: `${i * -0.65}s` }}>{stage.particle}</span>)}</div>}
        <span className="canvas-caption">A LITTLE WORLD OF FEELINGS ✦</span>
      </div>
      <div className="stage-controls">
        {fullscreenError && <p className="fullscreen-error" role="alert">{fullscreenError}</p>}
        <div className="controls-top"><div><div className="control-kicker">CURRENT FEELING</div><div className="control-title">Emotion stage <span className="stage-badge">{stage.name}</span></div></div><button type="button" className="text-button" onClick={() => setEditing(!editing)} aria-expanded={editing}>✎ &nbsp; Edit stages</button></div>
        <div className="slider-heading"><label htmlFor="intensity">Affection intensity</label><span>{showLabels ? stage.label : `${index + 1} / 8`}</span></div>
        <input id="intensity" className="range" type="range" min="0" max="7" step="1" value={index} onChange={event => { setIndex(Number(event.target.value)); setPlaying(false) }} style={{ background: `linear-gradient(to right, #ef9caf ${index / 7 * 100}%, #55565c ${index / 7 * 100}%)` }}/>
        <div className="range-labels"><span>NOT SO MUCH</span><span>ALL THE FEELS</span></div>
        {editing && <div className="stage-editor"><div className="editor-heading"><div><strong>Make the stages yours</strong><p>Give each feeling your own name and label.</p></div><button type="button" className="text-button" onClick={() => setEditing(false)} aria-label="Close stage editor">✕</button></div><label className="toggle-label"><input type="checkbox" checked={showLabels} onChange={event => setShowLabels(event.target.checked)}/> Show custom intensity labels</label><div className="editor-list">{stages.map((item, i) => <div key={i}><span>{String(i + 1).padStart(2, '0')}</span><input aria-label={`Stage ${i + 1} name`} maxLength={24} value={item.name} onChange={event => setStages(stages.map((s, j) => j === i ? { ...s, name: event.target.value } : s))}/><input aria-label={`Stage ${i + 1} intensity label`} maxLength={28} value={item.label} onChange={event => setStages(stages.map((s, j) => j === i ? { ...s, label: event.target.value } : s))}/></div>)}</div><button type="button" className="reset-stages" onClick={() => { setStages(defaultStages.map(item => ({ ...item }))); setShowLabels(true) }}>Reset to Default Stages</button></div>}
        <div className="controls-footer"><button type="button" className="customize-button" onClick={onCustomize}>← &nbsp; Customize Characters</button><span>MADE WITH ♡ & A LITTLE DRAMA</span></div>
      </div>
    </div>
  </section>
}

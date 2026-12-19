import type { Character } from './types'

interface Props {
  character: Character
  emotion?: number
  className?: string
}

export function CharacterPreview({ character: c, emotion = 1, className = '' }: Props) {
  const long = ['straight', 'wavy', 'bob', 'twintails', 'ponytail', 'wolf', 'braids'].includes(c.hairStyle)
  const hearts = emotion >= 4 && emotion <= 6
  const happy = emotion === 3
  const blush = c.accessories.includes('blush') || emotion >= 2
  const front: Record<Character['hairStyle'], string> = {
    buzzcut: 'M53 72 Q54 30 100 30 Q146 30 147 72 Q126 57 100 58 Q74 57 53 72Z',
    messy: 'M51 79 Q43 50 61 39 L55 28 L78 32 Q95 17 111 29 L130 24 L127 34 Q153 40 149 79 L135 64 L126 72 L112 53 L97 69 L84 55 L69 70Z',
    spiky: 'M51 78 L47 49 L63 53 L60 28 L81 41 L94 18 L104 39 L126 22 L130 46 L149 35 L148 78 L132 62 L118 69 L104 53 L91 68 L78 57 L65 70Z',
    curtain: 'M51 79 Q44 29 99 28 Q155 28 149 79 L139 69 Q117 65 100 43 Q85 65 61 70Z',
    sidepart: 'M51 79 Q45 29 99 29 Q153 29 149 79 L138 66 Q111 66 88 47 Q78 63 60 70Z',
    curly: 'M51 79 Q40 66 48 56 Q41 43 54 38 Q54 25 68 27 Q76 17 87 24 Q100 15 110 24 Q124 17 131 28 Q145 27 145 40 Q157 47 151 59 L148 79 Q136 63 126 68 Q113 55 102 66 Q90 54 78 68 Q64 61 51 79Z',
    undercut: 'M52 78 L52 57 Q52 30 91 29 Q128 19 148 45 L147 77 L137 65 Q109 64 87 48 Q74 62 61 65Z',
    straight: 'M51 80 Q43 27 100 27 Q157 27 149 80 L139 68 Q111 63 99 46 Q83 64 61 70Z',
    wavy: 'M51 80 Q42 28 100 27 Q157 28 149 80 L139 69 Q115 64 98 46 Q82 65 61 70Z',
    bob: 'M51 80 Q43 27 100 27 Q157 27 149 80 L138 68 L131 56 L123 68 L115 56 L106 68 L98 56 L89 68 L80 56 L70 69 L60 70Z',
    twintails: 'M51 80 Q44 28 100 28 Q156 28 149 80 L138 68 L128 56 L118 68 L107 53 L97 68 L86 54 L75 68 L62 69Z',
    ponytail: 'M51 80 Q44 28 100 28 Q156 28 149 80 L138 68 Q112 62 93 47 Q78 64 61 70Z',
    bun: 'M51 80 Q44 28 100 28 Q156 28 149 80 L138 68 Q112 62 95 47 Q79 64 61 70Z',
    wolf: 'M50 81 Q41 28 100 27 Q159 28 150 81 L139 70 L129 56 L120 70 L109 54 L99 69 L88 54 L77 70 L65 61Z',
    braids: 'M51 80 Q44 28 100 28 Q156 28 149 80 L138 68 Q111 64 98 46 Q82 64 61 70Z',
  }
  return (
    <svg className={className} viewBox="0 0 200 220" role="img" aria-label="Customized character">
      <g stroke="#23252a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        {c.hairStyle === 'bun' && <circle cx="102" cy="29" r="20" fill={c.hair} />}
        {c.hairStyle === 'ponytail' && <path d="M137 43 Q177 26 172 83 Q170 115 148 130 L139 75Z" fill={c.hair} />}
        {c.hairStyle === 'twintails' && <><path d="M58 48 Q20 38 24 83 Q25 117 44 131 L60 79Z" fill={c.hair}/><path d="M142 48 Q180 38 176 83 Q175 117 156 131 L140 79Z" fill={c.hair}/></>}
        {long && <path d={c.hairStyle === 'bob' ? 'M50 74 Q41 27 100 27 Q159 27 150 74 L156 135 Q100 149 44 135Z' : 'M50 74 Q41 27 100 27 Q159 27 150 74 L160 164 Q100 152 40 164Z'} fill={c.hair}/>}
        {c.hairStyle === 'braids' && <><path d="M51 92 Q30 121 45 169 L57 176 L67 163 L61 103Z" fill={c.hair}/><path d="M149 92 Q170 121 155 169 L143 176 L133 163 L139 103Z" fill={c.hair}/><path d="M43 125 l18 9 M42 143 l19 9 M157 125 l-18 9 M158 143 l-19 9" fill="none"/></>}
        <path d="M74 139 L74 157 Q49 161 39 180 L33 220 H167 L161 180 Q151 161 126 157 L126 139Z" fill={c.skin}/>
        <path d="M74 153 Q100 174 126 153 Q156 158 163 182 L169 220 H31 L37 182 Q44 158 74 153Z" fill={c.outfit === 'jacket' ? '#555b65' : c.outfit === 'jersey' ? '#f5f2eb' : c.outfit === 'hoodie' ? '#b5c5b8' : '#c9b9b1'}/>
        {c.outfit === 'jacket' && <><path d="M74 153 L86 174 L76 220 H31 L37 182 Q44 158 74 153Z M126 153 L114 174 L124 220 H169 L163 182 Q156 158 126 153Z" fill="#30333a"/><path d="M74 153 L66 169 L79 178 M126 153 L134 169 L121 178" fill="none" stroke="#82858b" strokeWidth="2"/></>}
        {c.outfit === 'jersey' && <><path d="M40 175 L70 186 M160 175 L130 186" stroke={c.accent} strokeWidth="8"/><path d="M78 157 Q100 181 122 157" fill="none" stroke={c.accent} strokeWidth="5"/><text x="100" y="207" textAnchor="middle" fill={c.accent} stroke="none" fontSize="24" fontWeight="800">07</text></>}
        {c.outfit === 'hoodie' && <><path d="M70 157 Q62 174 74 181 Q100 190 126 181 Q138 174 130 157" fill="none"/><path d="M92 182 L90 198 M108 182 L110 198 M79 211 Q100 205 121 211" fill="none" strokeWidth="2"/></>}
        {c.outfit === 'preppy' && <><path d="M74 153 L100 170 L87 181 L73 160 M126 153 L100 170 L113 181 L127 160" fill="#fffaf4"/><path d="M100 170 L95 187 L100 194 L105 187Z" fill="#aa727b"/></>}
        <ellipse cx="52" cy="101" rx="9" ry="14" fill={c.skin}/><ellipse cx="148" cy="101" rx="9" ry="14" fill={c.skin}/>
        <path d="M51 76 Q51 35 100 35 Q149 35 149 76 L147 108 Q144 145 100 151 Q56 145 53 108Z" fill={c.skin}/>
        <path d={front[c.hairStyle]} fill={c.hair}/>
        {c.accessories.includes('clip') && <path d="M127 53 l12 6 M124 59 l12 6" stroke="#f8c56d" strokeWidth="4"/>}
        {blush && <g fill="#ee8594" stroke="none" opacity={emotion >= 4 ? '.65' : '.38'}><ellipse cx="66" cy="112" rx="11" ry="6"/><ellipse cx="134" cy="112" rx="11" ry="6"/></g>}
        {hearts ? <g fill={emotion === 6 ? '#cf3055' : '#eb6480'} stroke="none"><path d="M75 111 C56 99 63 87 75 96 C87 87 94 99 75 111Z"/><path d="M125 111 C106 99 113 87 125 96 C137 87 144 99 125 111Z"/></g> : happy ? <path d="M65 103 Q75 92 85 103 M115 103 Q125 92 135 103" fill="none"/> : <><ellipse cx="75" cy="102" rx={emotion === 7 ? 8 : 6} ry={emotion === 7 ? 11 : 9} fill={c.eyes}/><ellipse cx="125" cy="102" rx={emotion === 7 ? 8 : 6} ry={emotion === 7 ? 11 : 9} fill={c.eyes}/><g fill="#fff" stroke="none"><circle cx="77" cy="99" r="2.5"/><circle cx="127" cy="99" r="2.5"/></g></>}
        {emotion === 0 || emotion === 7 ? <path d="M88 128 Q100 122 112 128 M57 83 l-7 -7 M143 83 l7 -7" fill="none"/> : emotion === 5 || emotion === 6 ? <path d="M91 125 Q100 140 109 125Z" fill="#b74f62"/> : <path d={emotion === 1 ? 'M92 127 L108 127' : 'M91 125 Q100 133 109 125'} fill="none"/>}
        {emotion === 0 && <path d="M151 83 Q161 95 153 99 Q145 97 151 83Z" fill="#a5d7e4" strokeWidth="2"/>}
        {c.accessories.includes('glasses') && <g fill="none" strokeWidth="2.5"><rect x="61" y="91" width="28" height="22" rx="8"/><rect x="111" y="91" width="28" height="22" rx="8"/><path d="M89 99 Q100 93 111 99 M61 98 L54 96 M139 98 L146 96"/></g>}
        {c.accessories.includes('septum') && <path d="M95 117 Q100 125 105 117" fill="none" stroke="#d4ae63" strokeWidth="2.5"/>}
        {c.accessories.includes('necklace') && <><path d="M82 160 Q100 179 118 160" fill="none" stroke="#e8c97e" strokeWidth="2"/><circle cx="100" cy="172" r="2.5" fill="#e8c97e" stroke="none"/></>}
      </g>
    </svg>
  )
}

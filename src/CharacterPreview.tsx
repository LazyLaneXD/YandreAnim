import type { Character } from './types'

interface Props {
  character: Character
  emotion?: number
  className?: string
}

export function CharacterPreview({ character: c, emotion = 1, className = '' }: Props) {
  const shortBack = ['bob', 'lob', 'shaggy', 'long-messy', 'mullet', 'shag', 'layered-mop', 'messy-mullet', 'surfer-shag', 'messy-bob', 'messy-wolf', 'curtain-shag']
  const long = ['straight', 'wavy', 'twintails', 'ponytail', 'wolf', 'braids', 'hime', 'side-braid', 'long-curly', 'long-wavy', 'layered', 'blunt-bangs', 'side-bangs', 'half-up', 'tousled-waves', 'messy-side-fringe', 'choppy-long-bangs', ...shortBack].includes(c.hairStyle)
  const eyeCovering = ['tousled-fringe', 'choppy-bangs', 'emo-sweep', 'messy-curtains', 'layered-mop', 'bedhead', 'messy-mullet', 'surfer-shag', 'curly-fringe', 'wispy-bangs', 'windswept', 'long-fringe', 'messy-undercut', 'messy-bob', 'messy-wolf', 'curtain-shag', 'tousled-waves', 'messy-pixie', 'messy-side-fringe', 'messy-ponytail', 'messy-space-buns', 'choppy-long-bangs'].includes(c.hairStyle)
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
    'long-messy': 'M49 85 Q39 48 59 39 L54 29 L77 33 Q95 17 111 29 L133 25 L129 36 Q155 42 151 85 L141 79 L135 91 L122 78 L111 91 L100 78 L88 91 L76 79 L64 91Z',
    shaggy: 'M49 85 Q39 30 100 28 Q158 28 151 85 L143 78 L139 101 L130 86 L120 91 L109 72 L99 86 L88 71 L78 87 L66 76 L57 95Z',
    quiff: 'M52 78 Q45 48 58 39 Q55 18 80 25 Q112 9 137 29 Q153 40 148 78 L138 64 Q110 60 91 45 Q74 61 60 68Z',
    pompadour: 'M52 78 L51 52 Q37 28 60 21 Q68 8 95 17 Q129 10 143 30 Q153 43 148 78 L137 63 Q111 57 90 43 Q74 58 60 68Z',
    mohawk: 'M52 77 L53 50 L71 48 L76 24 L86 31 L99 10 L109 31 L124 20 L129 48 L147 51 L148 77 L138 65 L62 65Z',
    fauxhawk: 'M51 78 L50 54 L66 49 L75 31 L85 37 L99 19 L110 37 L126 28 L133 48 L149 53 L148 78 L136 66 L64 66Z',
    crew: 'M52 76 L52 50 Q55 34 71 32 L129 32 Q145 34 148 50 L148 76 L138 63 L62 63Z',
    fringe: 'M50 80 Q43 30 100 28 Q155 30 150 80 L140 69 L132 81 L122 66 L112 82 L102 67 L91 81 L80 65 L69 79 L60 70Z',
    bowl: 'M50 81 Q41 28 100 27 Q159 28 150 81 L140 76 L130 78 L120 75 L110 78 L100 75 L90 78 L80 75 L70 78 L60 75Z',
    slicked: 'M52 77 Q44 30 100 28 Q155 30 148 77 L138 63 Q115 58 102 42 Q83 58 61 65Z',
    afro: 'M49 85 Q34 79 38 66 Q29 55 39 45 Q36 32 49 28 Q53 15 67 19 Q77 8 89 15 Q100 6 111 15 Q123 8 133 19 Q147 15 151 28 Q164 32 161 45 Q171 55 162 66 Q166 79 151 85 L139 69 Q125 65 113 68 Q100 59 87 68 Q75 64 61 70Z',
    waves: 'M52 78 Q43 35 65 31 Q75 26 84 32 Q95 25 105 31 Q116 25 126 32 Q151 35 148 78 L138 65 Q126 57 116 64 Q105 56 95 64 Q84 56 74 64 L62 69Z',
    mullet: 'M50 81 Q40 31 100 28 Q157 30 150 81 L139 72 L130 83 L117 68 L104 81 L92 67 L81 81 L69 69 L60 77Z',
    'man-bun': 'M52 78 Q43 30 100 28 Q156 30 148 78 L139 66 Q119 59 100 43 Q81 59 61 67Z',
    swept: 'M51 79 Q42 35 67 33 Q85 20 103 26 Q131 18 147 40 L149 79 L138 65 Q118 59 105 46 Q80 62 60 70Z',
    textured: 'M51 78 L48 52 L59 48 L57 36 L72 39 L79 26 L91 33 L102 23 L112 34 L126 27 L131 41 L145 39 L150 78 L138 67 L127 72 L116 61 L104 72 L93 60 L82 72 L70 62 L60 70Z',
    lob: 'M51 80 Q43 27 100 27 Q157 27 149 80 L139 70 Q112 64 97 46 Q82 64 61 70Z',
    pixie: 'M50 82 Q42 29 99 27 Q150 27 150 77 L141 67 L135 82 L126 65 L116 73 L102 55 Q83 70 61 72Z',
    hime: 'M51 80 Q43 27 100 27 Q157 27 149 80 L141 71 L140 116 L128 116 L128 70 L117 71 L106 69 L95 71 L84 69 L72 71 L72 116 L60 116 L60 71Z',
    'side-braid': 'M51 80 Q44 28 100 28 Q156 28 149 80 L138 68 Q111 64 96 45 Q80 64 61 70Z',
    'space-buns': 'M51 80 Q44 28 100 28 Q156 28 149 80 L138 69 L127 57 L116 70 L105 55 L94 70 L83 56 L72 70 L61 70Z',
    'low-ponytail': 'M51 80 Q44 28 100 28 Q156 28 149 80 L139 69 Q112 63 100 43 Q86 63 61 70Z',
    'side-ponytail': 'M51 80 Q44 28 100 28 Q156 28 149 80 L139 68 Q108 63 88 46 Q78 63 61 70Z',
    pigtails: 'M51 80 Q44 28 100 28 Q156 28 149 80 L139 69 L129 58 L117 70 L106 56 L94 70 L82 56 L71 70 L61 70Z',
    'long-curly': 'M49 82 Q39 67 48 56 Q41 43 54 38 Q54 25 68 27 Q76 17 87 24 Q100 15 110 24 Q124 17 131 28 Q145 27 145 40 Q157 47 151 59 L150 82 Q137 65 126 70 Q113 56 102 68 Q90 55 78 70 Q64 63 49 82Z',
    'long-wavy': 'M50 82 Q39 60 50 49 Q43 29 71 29 Q82 21 100 27 Q118 21 130 29 Q157 29 150 49 Q161 60 150 82 L138 70 Q114 63 98 45 Q82 64 62 70Z',
    layered: 'M49 83 Q40 28 100 27 Q160 28 151 83 L140 73 L135 88 L125 72 Q108 63 99 45 Q89 64 74 72 L65 88 L60 72Z',
    shag: 'M49 84 Q39 29 100 27 Q160 29 151 84 L142 77 L136 94 L126 76 L116 83 L105 65 L95 82 L84 65 L73 83 L64 76 L57 94Z',
    'blunt-bangs': 'M51 80 Q43 27 100 27 Q157 27 149 80 L140 70 L137 78 L63 78 L60 70Z',
    'side-bangs': 'M51 82 Q43 27 100 27 Q157 27 149 82 L140 71 Q104 75 82 48 Q74 66 60 72Z',
    'half-up': 'M51 80 Q44 28 100 28 Q156 28 149 80 L139 69 Q115 62 100 43 Q85 62 61 70Z',
    'top-knot': 'M51 80 Q44 28 100 28 Q156 28 149 80 L139 68 Q115 61 100 44 Q84 61 61 70Z',
    'tousled-fringe': 'M50 85 Q39 48 59 38 L55 28 L78 32 Q95 18 111 28 L133 25 L129 36 Q155 42 150 88 L142 80 L135 102 L124 91 L116 103 L104 88 L94 101 L83 89 L73 103 L63 91 L55 100Z',
    'choppy-bangs': 'M50 82 Q42 28 99 27 Q157 28 150 82 L141 75 L137 102 L127 89 L118 105 L108 87 L98 100 L88 85 L79 104 L69 90 L60 100Z',
    'emo-sweep': 'M50 83 Q39 31 98 27 Q153 25 150 81 L141 73 Q135 94 119 111 L119 96 Q99 108 81 109 L88 99 Q70 105 55 99Z',
    'messy-curtains': 'M49 85 Q40 30 98 26 Q158 28 151 85 L143 79 L135 104 L127 92 L119 101 Q108 88 100 54 Q94 80 82 101 L74 93 L64 104 L57 84Z',
    'layered-mop': 'M48 87 Q39 29 99 27 Q158 29 152 87 L144 80 L140 110 L130 98 L123 106 L113 89 L102 103 L91 87 L80 105 L70 94 L60 108 L56 88Z',
    bedhead: 'M49 85 L45 55 L58 50 L53 33 L73 37 L78 23 L93 31 L103 18 L113 32 L131 23 L129 40 L147 35 L151 83 L141 77 L134 99 L122 88 L113 101 L101 85 L89 102 L79 89 L68 101 L59 89Z',
    'messy-mullet': 'M49 84 L46 53 L58 49 L55 34 L76 36 L83 24 L96 31 L108 23 L119 33 L137 29 L150 47 L151 85 L142 79 L135 105 L125 91 L116 101 L105 85 L94 102 L83 90 L72 103 L61 91Z',
    'surfer-shag': 'M48 87 Q36 58 51 46 Q42 28 70 30 Q82 20 100 27 Q120 19 132 31 Q157 31 152 52 Q162 67 151 87 L141 80 L134 103 Q123 98 118 88 L110 100 L98 83 L87 101 L78 90 L66 104 L58 89Z',
    'curly-fringe': 'M49 84 Q38 74 47 64 Q37 54 48 46 Q43 33 56 31 Q59 19 72 24 Q81 14 92 22 Q104 13 113 22 Q126 15 133 27 Q147 25 147 39 Q160 45 153 58 Q160 68 151 84 L143 78 Q142 94 133 100 Q126 95 122 101 Q115 106 108 95 Q100 104 92 96 Q84 107 76 99 Q66 105 61 96 L54 101Z',
    'wispy-bangs': 'M50 83 Q41 29 99 27 Q157 28 150 83 L141 74 L137 96 L127 86 L120 103 L113 85 L105 96 L99 76 L93 95 L86 82 L77 102 L71 86 L60 98Z',
    windswept: 'M49 85 Q37 53 53 39 L43 33 L73 31 Q93 15 117 26 L141 20 L134 33 Q151 35 154 52 L166 52 L150 64 L151 83 L140 76 Q132 91 119 99 L124 87 Q104 102 87 104 L93 93 Q72 102 58 99Z',
    'long-fringe': 'M50 83 Q40 29 100 27 Q157 28 150 83 L141 76 L137 108 L127 99 L118 109 L108 96 L99 106 L89 96 L79 109 L69 98 L59 108Z',
    'messy-undercut': 'M52 80 L51 54 Q51 39 64 36 L60 25 L80 30 L91 20 L104 28 L119 22 L125 33 L142 29 L149 47 L148 80 L140 70 L133 99 L122 87 L113 101 L103 85 L92 100 L80 87 L68 99 L60 84Z',
    'messy-bob': 'M49 84 Q39 29 100 27 Q158 29 151 84 L142 78 L137 104 L127 92 L118 101 L106 86 L95 101 L84 88 L73 104 L63 91 L57 101Z',
    'messy-wolf': 'M48 86 L44 58 L56 48 L53 32 L74 35 L84 23 L99 29 L114 22 L126 33 L143 29 L153 55 L152 86 L143 80 L136 107 L125 92 L116 103 L104 84 L94 103 L82 87 L72 105 L62 92 L56 108Z',
    'curtain-shag': 'M49 85 Q39 29 99 27 Q159 29 151 85 L142 78 L135 106 L126 92 L118 101 Q108 84 100 54 Q92 85 81 101 L73 93 L64 106 L57 85Z',
    'tousled-waves': 'M49 85 Q38 63 50 49 Q43 30 70 29 Q83 20 100 27 Q119 20 132 30 Q158 30 150 49 Q162 64 151 85 L141 78 L134 102 Q123 97 117 88 L108 100 L98 82 L88 100 L79 89 L67 103 L58 89Z',
    'messy-pixie': 'M50 84 L46 55 L59 47 L56 34 L74 37 L84 25 L96 31 L108 24 L118 34 L135 29 L149 48 L150 83 L140 73 L134 95 L124 84 L114 100 L103 84 L92 99 L81 85 L70 102 L60 88Z',
    'messy-side-fringe': 'M50 84 Q40 29 100 27 Q158 28 150 84 L141 76 Q134 95 117 108 L121 94 Q99 107 80 109 L86 98 Q68 104 57 99Z',
    'messy-ponytail': 'M50 84 Q39 29 100 28 Q158 29 150 84 L141 76 L136 103 L126 89 L116 100 L105 84 L94 100 L83 87 L72 102 L61 89 L56 104Z',
    'messy-space-buns': 'M50 84 Q40 29 100 28 Q158 29 150 84 L141 76 L135 102 L126 91 L116 103 L105 86 L94 101 L83 87 L72 103 L62 91 L56 102Z',
    'choppy-long-bangs': 'M50 84 Q40 28 100 27 Q159 28 150 84 L142 76 L137 108 L127 94 L118 106 L108 91 L98 105 L88 90 L78 107 L68 93 L59 106Z',
  }
  return (
    <svg className={className} viewBox="0 0 200 220" role="img" aria-label="Customized character">
      <g stroke="#23252a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        {c.hairStyle === 'bun' && <circle cx="102" cy="29" r="20" fill={c.hair} />}
        {c.hairStyle === 'man-bun' && <circle cx="141" cy="38" r="13" fill={c.hair}/>}
        {c.hairStyle === 'top-knot' && <circle cx="100" cy="23" r="16" fill={c.hair}/>}
        {c.hairStyle === 'space-buns' && <><circle cx="58" cy="32" r="18" fill={c.hair}/><circle cx="142" cy="32" r="18" fill={c.hair}/></>}
        {c.hairStyle === 'messy-space-buns' && <><path d="M43 40 L36 32 L43 28 L40 19 L50 20 L56 12 L63 19 L72 17 L71 27 L79 33 L72 40Z" fill={c.hair}/><path d="M157 40 L164 32 L157 28 L160 19 L150 20 L144 12 L137 19 L128 17 L129 27 L121 33 L128 40Z" fill={c.hair}/></>}
        {c.hairStyle === 'half-up' && <circle cx="100" cy="28" r="13" fill={c.hair}/>}
        {c.hairStyle === 'ponytail' && <path d="M137 43 Q177 26 172 83 Q170 115 148 130 L139 75Z" fill={c.hair} />}
        {c.hairStyle === 'messy-ponytail' && <path d="M136 42 Q172 25 174 61 L181 53 L177 79 L183 77 Q177 116 156 138 L159 121 L147 130 L139 75Z" fill={c.hair}/>}
        {c.hairStyle === 'low-ponytail' && <path d="M135 82 Q176 72 169 120 Q166 147 146 159 L137 105Z" fill={c.hair}/>}
        {c.hairStyle === 'side-ponytail' && <path d="M139 55 Q180 46 177 93 Q176 130 154 151 L141 85Z" fill={c.hair}/>}
        {c.hairStyle === 'pigtails' && <><path d="M57 77 Q25 75 27 112 Q29 143 48 153 L62 103Z" fill={c.hair}/><path d="M143 77 Q175 75 173 112 Q171 143 152 153 L138 103Z" fill={c.hair}/></>}
        {c.hairStyle === 'twintails' && <><path d="M58 48 Q20 38 24 83 Q25 117 44 131 L60 79Z" fill={c.hair}/><path d="M142 48 Q180 38 176 83 Q175 117 156 131 L140 79Z" fill={c.hair}/></>}
        {long && <path d={shortBack.includes(c.hairStyle) ? 'M50 74 Q41 27 100 27 Q159 27 150 74 L156 135 Q100 149 44 135Z' : c.hairStyle === 'long-curly' ? 'M50 74 Q32 42 51 31 Q100 8 149 31 Q168 42 150 74 Q165 88 153 101 Q167 115 155 128 Q168 145 157 164 Q100 152 43 164 Q32 145 45 128 Q33 115 47 101 Q35 88 50 74Z' : ['long-wavy', 'tousled-waves'].includes(c.hairStyle) ? 'M50 74 Q41 27 100 27 Q159 27 150 74 Q161 88 153 103 Q164 119 155 135 Q166 150 160 164 Q100 152 40 164 Q34 150 45 135 Q36 119 47 103 Q39 88 50 74Z' : 'M50 74 Q41 27 100 27 Q159 27 150 74 L160 164 Q100 152 40 164Z'} fill={c.hair}/>}
        {c.hairStyle === 'side-braid' && <><path d="M140 91 Q170 110 158 166 L146 182 L133 168 L135 111Z" fill={c.hair}/><path d="M137 121 l22 10 M135 140 l23 10 M137 158 l18 8" fill="none"/></>}
        {c.hairStyle === 'braids' && <><path d="M51 92 Q30 121 45 169 L57 176 L67 163 L61 103Z" fill={c.hair}/><path d="M149 92 Q170 121 155 169 L143 176 L133 163 L139 103Z" fill={c.hair}/><path d="M43 125 l18 9 M42 143 l19 9 M157 125 l-18 9 M158 143 l-19 9" fill="none"/></>}
        <path d="M74 139 L74 157 Q49 161 39 180 L33 220 H167 L161 180 Q151 161 126 157 L126 139Z" fill={c.skin}/>
        <path d="M74 153 Q100 174 126 153 Q156 158 163 182 L169 220 H31 L37 182 Q44 158 74 153Z" fill={c.outfit === 'jacket' ? '#555b65' : c.outfit === 'jersey' ? '#f5f2eb' : c.outfit === 'hoodie' ? '#b5c5b8' : '#c9b9b1'}/>
        {c.outfit === 'jacket' && <><path d="M74 153 L86 174 L76 220 H31 L37 182 Q44 158 74 153Z M126 153 L114 174 L124 220 H169 L163 182 Q156 158 126 153Z" fill="#30333a"/><path d="M74 153 L66 169 L79 178 M126 153 L134 169 L121 178" fill="none" stroke="#82858b" strokeWidth="2"/></>}
        {c.outfit === 'jersey' && <><path d="M40 175 L70 186 M160 175 L130 186" stroke={c.accent} strokeWidth="8"/><path d="M78 157 Q100 181 122 157" fill="none" stroke={c.accent} strokeWidth="5"/><text x="100" y="207" textAnchor="middle" fill={c.accent} stroke="none" fontSize="24" fontWeight="800">07</text></>}
        {c.outfit === 'hoodie' && <><path d="M70 157 Q62 174 74 181 Q100 190 126 181 Q138 174 130 157" fill="none"/><path d="M92 182 L90 198 M108 182 L110 198 M79 211 Q100 205 121 211" fill="none" strokeWidth="2"/></>}
        {c.outfit === 'preppy' && <><path d="M74 153 L100 170 L87 181 L73 160 M126 153 L100 170 L113 181 L127 160" fill="#fffaf4"/><path d="M100 170 L95 187 L100 194 L105 187Z" fill="#aa727b"/></>}
        <ellipse cx="52" cy="101" rx="9" ry="14" fill={c.skin}/><ellipse cx="148" cy="101" rx="9" ry="14" fill={c.skin}/>
        <path d="M51 76 Q51 35 100 35 Q149 35 149 76 L147 108 Q144 145 100 151 Q56 145 53 108Z" fill={c.skin}/>
        {!eyeCovering && <path d={front[c.hairStyle]} fill={c.hair}/>}
        {blush && <g fill="#ee8594" stroke="none" opacity={emotion >= 4 ? '.65' : '.38'}><ellipse cx="66" cy="112" rx="11" ry="6"/><ellipse cx="134" cy="112" rx="11" ry="6"/></g>}
        {hearts ? <g fill={emotion === 6 ? '#cf3055' : '#eb6480'} stroke="none"><path d="M75 111 C56 99 63 87 75 96 C87 87 94 99 75 111Z"/><path d="M125 111 C106 99 113 87 125 96 C137 87 144 99 125 111Z"/></g> : happy ? <path d="M65 103 Q75 92 85 103 M115 103 Q125 92 135 103" fill="none"/> : <><ellipse cx="75" cy="102" rx={emotion === 7 ? 8 : 6} ry={emotion === 7 ? 11 : 9} fill={c.eyes}/><ellipse cx="125" cy="102" rx={emotion === 7 ? 8 : 6} ry={emotion === 7 ? 11 : 9} fill={c.eyes}/><g fill="#fff" stroke="none"><circle cx="77" cy="99" r="2.5"/><circle cx="127" cy="99" r="2.5"/></g></>}
        {eyeCovering && <path d={front[c.hairStyle]} fill={c.hair}/>}
        {c.hairStyle === 'long-messy' && <path d="M51 77 L64 84 L76 76 L88 88 L100 77 L111 89 L122 76 L135 87 L149 77 L145 99 L136 101.8 L116 101.8 L109 95 L103 101.8 L85 101.8 L80 96 L75 101.8 L62 101.8 L54 96Z" fill={c.hair} stroke="none"/>}
        {c.accessories.includes('clip') && <path d="M127 53 l12 6 M124 59 l12 6" stroke="#f8c56d" strokeWidth="4"/>}
        {emotion === 0 || emotion === 7 ? <path d="M88 128 Q100 122 112 128 M57 83 l-7 -7 M143 83 l7 -7" fill="none"/> : emotion === 5 || emotion === 6 ? <path d="M91 125 Q100 140 109 125Z" fill="#b74f62"/> : <path d={emotion === 1 ? 'M92 127 L108 127' : 'M91 125 Q100 133 109 125'} fill="none"/>}
        {emotion === 0 && <path d="M151 83 Q161 95 153 99 Q145 97 151 83Z" fill="#a5d7e4" strokeWidth="2"/>}
        {c.accessories.includes('glasses') && <g fill="none" strokeWidth="2.5"><rect x="61" y="91" width="28" height="22" rx="8"/><rect x="111" y="91" width="28" height="22" rx="8"/><path d="M89 99 Q100 93 111 99 M61 98 L54 96 M139 98 L146 96"/></g>}
        {c.accessories.includes('septum') && <path d="M95 117 Q100 125 105 117" fill="none" stroke="#d4ae63" strokeWidth="2.5"/>}
        {c.accessories.includes('necklace') && <><path d="M82 160 Q100 179 118 160" fill="none" stroke="#e8c97e" strokeWidth="2"/><circle cx="100" cy="172" r="2.5" fill="#e8c97e" stroke="none"/></>}
      </g>
    </svg>
  )
}

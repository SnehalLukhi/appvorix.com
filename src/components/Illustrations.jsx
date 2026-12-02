// Hand-built flat SVG scenes and decorations. No external images, so every page works offline.

const C = {
  ink: '#172b35',
  coral: '#2f7491',
  coralSoft: '#eaf3f6',
  coralMid: '#9ccbdc',
  mint: '#2f7490',
  mintSoft: '#eaf3f6',
  mintMid: '#9cc4d3',
  sun: '#3b82a0',
  sunSoft: '#eaf3f6',
  sunMid: '#9ccbdc',
  sky: '#3b82a0',
  skySoft: '#eaf3f6',
  skyMid: '#9ccbdc',
  lilac: '#3b82a0',
  lilacSoft: '#eaf3f6',
  lilacMid: '#a7cddb',
  white: '#ffffff',
  cream: '#ffffff',
}

const Svg = ({ children, className = '', viewBox = '0 0 320 260', label }) => (
  <svg
    viewBox={viewBox}
    className={className}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    xmlns="http://www.w3.org/2000/svg"
  >
    {children}
  </svg>
)

export const AppTile = ({ className = '', fill = '#3b82a0', stroke = '#163b45', children }) => (
  <span className={`grid place-items-center rounded-[22%] border ${className}`} style={{ background: fill, borderColor: stroke, color: stroke }} aria-hidden="true">{children}</span>
)

export const Sparkline = ({ className = '', color = '#163b45', d = 'M0 30C14 28 20 18 34 20S54 8 68 12 90 2 100 4' }) => (
  <svg viewBox="0 0 100 34" className={className} fill="none" aria-hidden="true">
    <path d={d} stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Sparkle = ({ className = '', color = C.sun, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5z" fill={color} />
  </svg>
)

const Coin = ({ x, y, w = 64, shade = C.sunMid, face = C.sun }) => (
  <g>
    <ellipse cx={x} cy={y + 9} rx={w / 2} ry={w / 5} fill={shade} />
    <rect x={x - w / 2} y={y} width={w} height="9" fill={shade} />
    <ellipse cx={x} cy={y} rx={w / 2} ry={w / 5} fill={face} />
    <ellipse cx={x} cy={y} rx={w / 3.2} ry={w / 8} fill="none" stroke={shade} strokeWidth="2.5" />
  </g>
)

export const IlloSearch = ({ className }) => (
  <Svg className={className} label="Illustration of a search results page with a magnifier and a coin">
    <circle cx="160" cy="132" r="112" fill={C.coralSoft} />
    <rect x="50" y="52" width="184" height="130" rx="18" fill={C.white} />
    <path d="M50 70a18 18 0 0 1 18-18h148a18 18 0 0 1 18 18v10H50z" fill={C.coral} />
    <circle cx="68" cy="66" r="4" fill={C.white} />
    <circle cx="82" cy="66" r="4" fill={C.white} opacity=".7" />
    <circle cx="96" cy="66" r="4" fill={C.white} opacity=".4" />
    <rect x="66" y="94" width="120" height="14" rx="7" fill={C.lilacSoft} />
    <rect x="66" y="116" width="150" height="9" rx="4.5" fill={C.ink} opacity=".12" />
    <rect x="66" y="132" width="110" height="9" rx="4.5" fill={C.ink} opacity=".12" />
    <rect x="66" y="152" width="46" height="18" rx="9" fill={C.mint} />
    <text x="89" y="165" textAnchor="middle" fontFamily="Familjen Grotesk, sans-serif" fontWeight="600" fontSize="11" fill={C.white}>Ad</text>
    <rect x="120" y="156" width="70" height="9" rx="4.5" fill={C.ink} opacity=".12" />
    <circle cx="214" cy="150" r="40" fill={C.skySoft} stroke={C.ink} strokeWidth="8" />
    <path d="M243 180l30 30" stroke={C.ink} strokeWidth="13" strokeLinecap="round" />
    <circle cx="214" cy="150" r="20" fill={C.sun} />
    <circle cx="214" cy="150" r="13" fill="none" stroke="#8fc1d4" strokeWidth="2.5" />
    <text x="214" y="156" textAnchor="middle" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="17" fill={C.ink}>$</text>
    <path d="M262 62l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill={C.sun} />
    <circle cx="36" cy="120" r="6" fill={C.lilac} />
  </Svg>
)

export const IlloSocial = ({ className }) => (
  <Svg className={className} label="Illustration of chat bubbles with hearts and thumbs-up">
    <circle cx="160" cy="132" r="112" fill={C.skySoft} />
    <rect x="52" y="52" width="170" height="78" rx="30" fill={C.white} />
    <path d="M86 130l-6 26 30-26z" fill={C.white} />
    <circle cx="84" cy="91" r="20" fill={C.coralMid} />
    <circle cx="84" cy="86" r="7" fill={C.white} />
    <path d="M70 105a14 14 0 0 1 28 0z" fill={C.white} />
    <rect x="114" y="76" width="82" height="10" rx="5" fill={C.ink} opacity=".15" />
    <rect x="114" y="95" width="56" height="10" rx="5" fill={C.ink} opacity=".1" />
    <rect x="112" y="150" width="166" height="70" rx="30" fill={C.sky} />
    <path d="M250 220l10 24-34-24z" fill={C.sky} />
    <path d="M168 200c-9-6-16-11-16-19 0-6 4-10 9-10 3 0 6 2 7 4 1-2 4-4 7-4 5 0 9 4 9 10 0 8-7 13-16 19z" fill={C.white} />
    <rect x="200" y="176" width="58" height="9" rx="4.5" fill={C.white} opacity=".7" />
    <rect x="200" y="194" width="38" height="9" rx="4.5" fill={C.white} opacity=".45" />
    <g transform="translate(236 40) rotate(12)">
      <circle r="24" fill={C.coral} />
      <path d="M0 11c-9-6-15-10-15-18 0-5 4-9 8-9 3 0 6 2 7 4 1-2 4-4 7-4 4 0 8 4 8 9 0 8-6 12-15 18z" fill={C.white} />
    </g>
    <path d="M40 176l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
    <circle cx="288" cy="120" r="6" fill={C.lilac} />
  </Svg>
)

export const IlloMoney = ({ className }) => (
  <Svg className={className} label="Illustration of coin stacks with a sprout growing from the tallest stack">
    <circle cx="160" cy="132" r="112" fill={C.mintSoft} />
    <ellipse cx="160" cy="224" rx="118" ry="14" fill={C.ink} opacity=".08" />
    {[0, 1].map((i) => <Coin key={`a${i}`} x={80} y={200 - i * 14} w={64} />)}
    {[0, 1, 2, 3, 4].map((i) => <Coin key={`b${i}`} x={160} y={200 - i * 14} w={68} shade={C.sunMid} face={C.sun} />)}
    {[0, 1, 2].map((i) => <Coin key={`c${i}`} x={240} y={200 - i * 14} w={60} shade={C.coralMid} face={C.coral} />)}
    <path d="M160 126V96" stroke={C.mint} strokeWidth="6" strokeLinecap="round" />
    <path d="M160 108c-24 2-36-10-38-28 24-2 38 8 38 28z" fill={C.mint} />
    <path d="M160 100c20 0 32-10 34-26-22-2-34 8-34 26z" fill="#163b45" />
    <g transform="translate(236 70)">
      <circle r="22" fill={C.white} />
      <path d="M-8 4l7-9 6 6 9-11" fill="none" stroke={C.mint} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M60 80l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
  </Svg>
)

export const IlloDigital = ({ className }) => (
  <Svg className={className} label="Illustration of a megaphone, target and bar chart">
    <circle cx="160" cy="132" r="112" fill={C.lilacSoft} />
    <g transform="rotate(-12 120 130)">
      <path d="M62 108h46l62-34v112l-62-34H62a14 14 0 0 1-14-14v-16a14 14 0 0 1 14-14z" fill={C.lilac} />
      <path d="M170 74v112l14 4V70z" fill="#2a6676" />
      <rect x="70" y="140" width="26" height="46" rx="10" fill={C.coral} />
      <rect x="62" y="108" width="46" height="46" rx="12" fill="#a7cddb" opacity=".5" />
    </g>
    <path d="M206 96c14 10 14 32 0 42" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    <path d="M222 80c26 18 26 56 0 74" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" opacity=".5" />
    <g transform="translate(238 192)">
      <circle r="34" fill={C.white} />
      <circle r="24" fill={C.coral} />
      <circle r="14" fill={C.white} />
      <circle r="6" fill={C.coral} />
    </g>
    <rect x="52" y="188" width="14" height="30" rx="5" fill={C.mint} />
    <rect x="72" y="172" width="14" height="46" rx="5" fill={C.sun} />
    <rect x="92" y="156" width="14" height="62" rx="5" fill={C.sky} />
    <path d="M64 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
  </Svg>
)

export const IlloCro = ({ className }) => (
  <Svg className={className} label="Illustration of a funnel with A and B test cards">
    <circle cx="160" cy="132" r="112" fill={C.sunSoft} />
    <path d="M96 62h128a10 10 0 0 1 8 16l-46 52v46l-24 14v-60L88 78a10 10 0 0 1 8-16z" fill={C.lilac} />
    <ellipse cx="160" cy="64" rx="70" ry="9" fill={C.lilacMid} />
    <g fill={C.white}>
      <circle cx="132" cy="48" r="7" fill={C.coral} />
      <circle cx="160" cy="40" r="7" fill={C.sky} />
      <circle cx="188" cy="48" r="7" fill={C.mint} />
    </g>
    <circle cx="160" cy="214" r="26" fill={C.mint} />
    <path d="M148 214l8 9 16-18" fill="none" stroke={C.white} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="rotate(-8 70 170)">
      <rect x="36" y="140" width="64" height="60" rx="14" fill={C.white} />
      <text x="68" y="178" textAnchor="middle" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="30" fill={C.ink} opacity=".35">A</text>
    </g>
    <g transform="rotate(8 250 170)">
      <rect x="218" y="140" width="64" height="60" rx="14" fill={C.coral} />
      <text x="250" y="178" textAnchor="middle" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="30" fill={C.white}>B</text>
      <path d="M266 138l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={C.sun} />
    </g>
  </Svg>
)

export const IlloGrowth = ({ className }) => (
  <Svg className={className} label="Illustration of a rocket launching above rising bars">
    <circle cx="160" cy="132" r="112" fill={C.coralSoft} />
    <ellipse cx="72" cy="206" rx="44" ry="16" fill={C.white} />
    <ellipse cx="256" cy="214" rx="46" ry="16" fill={C.white} />
    <rect x="48" y="168" width="22" height="46" rx="7" fill={C.mint} />
    <rect x="76" y="148" width="22" height="66" rx="7" fill={C.sun} />
    <rect x="104" y="126" width="22" height="88" rx="7" fill={C.sky} />
    <g transform="rotate(32 190 130)">
      <path d="M190 28c26 22 36 56 30 98h-60c-6-42 4-76 30-98z" fill={C.white} />
      <path d="M190 28c10 9 18 19 23 30h-46c5-11 13-21 23-30z" fill={C.coral} />
      <circle cx="190" cy="86" r="14" fill={C.sky} stroke={C.ink} strokeWidth="5" />
      <path d="M160 100l-22 28 24 6zM220 100l22 28-24 6z" fill={C.coral} />
      <path d="M176 126h28l-6 36h-16z" fill={C.sun} />
      <path d="M182 126h16l-3 50h-10z" fill={C.coral} />
    </g>
    <path d="M52 100l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
    <circle cx="280" cy="80" r="6" fill={C.lilac} />
    <circle cx="246" cy="56" r="4" fill={C.mint} />
  </Svg>
)

export const IlloMail = ({ className }) => (
  <Svg className={className} label="Illustration of an envelope and a paper plane">
    <circle cx="160" cy="132" r="112" fill={C.skySoft} />
    <rect x="64" y="96" width="176" height="116" rx="20" fill={C.white} />
    <path d="M64 116c0-11 9-20 20-20h136c11 0 20 9 20 20l-88 58z" fill={C.sky} />
    <path d="M64 206l76-52M240 206l-76-52" stroke={C.skyMid} strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(152 150)">
      <circle r="17" fill={C.coral} />
      <path d="M0 8c-7-5-11-8-11-14 0-4 3-6 6-6 2 0 4 1 5 3 1-2 3-3 5-3 3 0 6 2 6 6 0 6-4 9-11 14z" fill={C.white} />
    </g>
    <g transform="translate(244 60) rotate(14)">
      <path d="M0 0l56 -18-20 52-12-16z" fill={C.lilac} />
      <path d="M24 18l12-16" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
      <path d="M24 18l-2 16 10-9z" fill="#2a6676" />
    </g>
    <path d="M236 82c-26 18-52 6-74 20" fill="none" stroke={C.ink} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" opacity=".5" />
    <path d="M50 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
  </Svg>
)

export const IlloJobs = ({ className }) => (
  <Svg className={className} label="Illustration of a laptop with a chart and a coffee cup">
    <circle cx="160" cy="132" r="112" fill={C.mintSoft} />
    <rect x="76" y="76" width="168" height="108" rx="14" fill={C.ink} />
    <rect x="86" y="86" width="148" height="88" rx="8" fill={C.white} />
    <rect x="98" y="132" width="16" height="30" rx="4" fill={C.mintMid} />
    <rect x="122" y="118" width="16" height="44" rx="4" fill={C.sun} />
    <rect x="146" y="104" width="16" height="58" rx="4" fill={C.coral} />
    <path d="M174 140l16-14 12 8 22-24" fill="none" stroke={C.lilac} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M56 188h208l-12 22a10 10 0 0 1-9 5H77a10 10 0 0 1-9-5z" fill="#172b35" />
    <rect x="140" y="188" width="40" height="6" rx="3" fill={C.ink} opacity=".5" />
    <g transform="translate(256 168)">
      <path d="M0 0h34v26a14 14 0 0 1-14 14h-6A14 14 0 0 1 0 26z" fill={C.coral} />
      <path d="M34 8h6a9 9 0 0 1 0 18h-6" fill="none" stroke={C.coral} strokeWidth="5" />
      <path d="M10 -6c-4-6 4-8 0-14M22 -6c-4-6 4-8 0-14" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" opacity=".35" />
    </g>
    <path d="M62 66l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
  </Svg>
)

export const IlloChecklist = ({ className }) => (
  <Svg className={className} label="Illustration of a checklist clipboard with a gift ribbon">
    <circle cx="160" cy="132" r="112" fill={C.lilacSoft} />
    <rect x="84" y="46" width="152" height="188" rx="20" fill={C.white} />
    <rect x="124" y="34" width="72" height="28" rx="12" fill={C.lilac} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(104 ${86 + i * 34})`}>
        <rect width="24" height="24" rx="8" fill={i < 3 ? C.mint : C.ink} opacity={i < 3 ? 1 : 0.1} />
        {i < 3 && <path d="M6 12l5 5 8-10" fill="none" stroke={C.white} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />}
        <rect x="36" y="4" width={i % 2 ? 70 : 90} height="9" rx="4.5" fill={C.ink} opacity=".15" />
        <rect x="36" y="16" width="48" height="6" rx="3" fill={C.ink} opacity=".08" />
      </g>
    ))}
    <g transform="translate(252 190) rotate(10)">
      <rect x="-26" y="-14" width="52" height="44" rx="10" fill={C.coral} />
      <rect x="-30" y="-26" width="60" height="18" rx="8" fill={C.coralMid} />
      <rect x="-5" y="-26" width="10" height="56" fill={C.sun} />
      <path d="M0 -26c-14-16-26-4-14 2zM0 -26c14-16 26-4 14 2z" fill={C.sun} />
    </g>
    <path d="M56 80l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
  </Svg>
)

export const IlloShield = ({ className }) => (
  <Svg className={className} label="Illustration of a shield with a lock">
    <circle cx="160" cy="132" r="112" fill={C.mintSoft} />
    <path d="M160 36l82 28v62c0 52-34 86-82 104-48-18-82-52-82-104V64z" fill={C.mint} />
    <path d="M160 36l82 28v62c0 52-34 86-82 104z" fill="#163b45" opacity=".35" />
    <rect x="124" y="114" width="72" height="62" rx="16" fill={C.white} />
    <path d="M140 114v-14a20 20 0 0 1 40 0v14" fill="none" stroke={C.white} strokeWidth="9" />
    <circle cx="160" cy="142" r="8" fill={C.ink} />
    <rect x="156" y="146" width="8" height="16" rx="4" fill={C.ink} />
    <path d="M60 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
    <circle cx="272" cy="90" r="6" fill={C.lilac} />
  </Svg>
)

export const IlloTeam = ({ className }) => (
  <Svg className={className} viewBox="0 0 360 260" label="Illustration of three friendly teammates beside a big phone">
    <circle cx="180" cy="132" r="118" fill={C.sunSoft} />
    <rect x="132" y="40" width="96" height="176" rx="22" fill={C.ink} />
    <rect x="140" y="52" width="80" height="152" rx="14" fill={C.white} />
    <rect x="164" y="45" width="32" height="5" rx="2.5" fill="#172b35" />
    <rect x="148" y="64" width="64" height="38" rx="10" fill={C.mintSoft} />
    <path d="M154 94l14-14 10 8 22-18" fill="none" stroke={C.mint} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="148" y="110" width="64" height="12" rx="6" fill={C.skySoft} />
    <rect x="148" y="128" width="64" height="12" rx="6" fill={C.coralSoft} />
    <rect x="148" y="146" width="40" height="12" rx="6" fill={C.lilacSoft} />
    <circle cx="198" cy="182" r="12" fill={C.sun} />
    {/* left person */}
    <g transform="translate(70 120)">
      <rect x="-26" y="52" width="52" height="82" rx="24" fill={C.coral} />
      <circle cx="0" cy="26" r="26" fill="#c9dfe7" />
      <path d="M-27 22c0-22 14-30 28-30s26 8 26 28c-8-12-18-14-28-14s-18 4-26 16z" fill={C.ink} />
      <circle cx="-8" cy="28" r="3" fill={C.ink} />
      <circle cx="9" cy="28" r="3" fill={C.ink} />
      <path d="M-6 38c4 5 10 5 14 0" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M22 70l26-20" stroke={C.coral} strokeWidth="14" strokeLinecap="round" />
    </g>
    {/* right person */}
    <g transform="translate(292 118)">
      <rect x="-26" y="54" width="52" height="82" rx="24" fill={C.sky} />
      <circle cx="0" cy="28" r="26" fill="#3b82a0" />
      <circle cx="0" cy="-2" r="20" fill={C.ink} />
      <circle cx="-9" cy="30" r="3" fill={C.white} />
      <circle cx="9" cy="30" r="3" fill={C.white} />
      <path d="M-7 40c4 5 10 5 14 0" fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
      <path d="M-22 72l-26-20" stroke={C.sky} strokeWidth="14" strokeLinecap="round" />
    </g>
    <ellipse cx="180" cy="248" rx="140" ry="8" fill={C.ink} opacity=".08" />
    <path d="M286 52l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.coral} />
    <path d="M60 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.lilac} />
  </Svg>
)

export const Illo404 = ({ className }) => (
  <Svg className={className} label="Illustration of a confused phone showing 404">
    <circle cx="160" cy="132" r="112" fill={C.lilacSoft} />
    <g transform="rotate(-8 160 130)">
      <rect x="104" y="40" width="112" height="188" rx="26" fill={C.ink} />
      <rect x="113" y="52" width="94" height="164" rx="18" fill={C.white} />
      <rect x="146" y="44" width="28" height="5" rx="2.5" fill="#172b35" />
      <text x="160" y="128" textAnchor="middle" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="38" fill={C.coral}>404</text>
      <circle cx="140" cy="154" r="5" fill={C.ink} />
      <circle cx="180" cy="154" r="5" fill={C.ink} />
      <path d="M142 184c8-9 28-9 36 0" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    </g>
    <text x="70" y="86" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="42" fill={C.sky}>?</text>
    <text x="246" y="70" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="34" fill={C.mint}>?</text>
    <text x="256" y="190" fontFamily="Familjen Grotesk, sans-serif" fontWeight="700" fontSize="48" fill={C.sun}>?</text>
    <Coin x={64} y={196} w={44} />
  </Svg>
)

export const IlloPlane = ({ className }) => (
  <Svg className={className} label="Illustration of a paper plane and a heart">
    <circle cx="160" cy="132" r="112" fill={C.mintSoft} />
    <path d="M70 150L250 66l-52 140-34-40z" fill={C.mint} />
    <path d="M164 166l34 40 52-140z" fill="#163b45" opacity=".45" />
    <path d="M164 166l-12 44 24-26z" fill="#163b45" />
    <path d="M70 150c-20 30-40 20-36 52" fill="none" stroke={C.ink} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" opacity=".5" />
    <g transform="translate(236 192)">
      <circle r="20" fill={C.coral} />
      <path d="M0 9c-8-5-12-9-12-15 0-4 3-7 7-7 2 0 4 1 5 3 1-2 3-3 5-3 4 0 7 3 7 7 0 6-4 10-12 15z" fill={C.white} />
    </g>
    <path d="M70 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={C.sun} />
  </Svg>
)

const MAP = {
  search: IlloSearch,
  social: IlloSocial,
  digital: IlloDigital,
  money: IlloMoney,
  cro: IlloCro,
  growth: IlloGrowth,
}

export const ServiceIllo = ({ name, className }) => {
  const Comp = MAP[name] || IlloGrowth
  return <Comp className={className} />
}

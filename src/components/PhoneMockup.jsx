import { useEffect, useId, useState } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion'
import { Battery, Download, Layers, Play, Signal, Wallet, Wifi } from 'lucide-react'

// A smartphone built entirely in code, with a tiny mock "app dashboard" inside.
// Every number shown is ILLUSTRATIVE demo data and is labelled as such.

const TABS = [
  { id: 'earnings', label: 'Earnings', Icon: Wallet },
  { id: 'ads', label: 'Ad units', Icon: Layers },
  { id: 'installs', label: 'Installs', Icon: Download },
]

const useCountUp = (target, decimals = 0) => {
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? target : 0)
  useEffect(() => {
    if (reduce) {
      setValue(target)
      return undefined
    }
    const controls = animate(0, target, { duration: 1.1, ease: 'easeOut', onUpdate: setValue })
    return () => controls.stop()
  }, [target, reduce])
  return value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

const ScreenTitle = ({ title, sub }) => (
  <div className="flex items-start justify-between gap-2">
    <div>
      <div className="font-display text-[15px] font-semibold leading-tight text-ink">{title}</div>
      <div className="text-[10px] font-bold text-ink-500">{sub}</div>
    </div>
    <span className="rounded-full bg-lime px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-forest-950">Demo data</span>
  </div>
)

const EarningsScreen = () => {
  const total = useCountUp(482.3, 2)
  const bars = [38, 52, 44, 66, 58, 80, 92]
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const rows = [
    { name: 'Rewarded video', amt: '$214.00', dot: 'bg-lime' },
    { name: 'Interstitial', amt: '$172.30', dot: 'bg-teal' },
    { name: 'Banner', amt: '$96.00', dot: 'bg-moss' },
  ]
  return (
    <div className="space-y-3 px-4 pt-1">
      <ScreenTitle title="Today's earnings" sub="Estimated, all ad units" />
      <div className="rounded-2xl bg-forest p-3.5 text-white">
        <div className="text-[10px] font-bold text-forest-200">Revenue today</div>
        <div className="font-display text-[30px] font-semibold leading-none">${total}</div>
        <svg viewBox="0 0 220 64" className="mt-2 h-14 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="earnFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3b82a0" stopOpacity=".45" />
              <stop offset="1" stopColor="#3b82a0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 52C18 46 28 50 46 38S78 30 100 34 138 14 160 20 200 6 220 8V64H0z" fill="url(#earnFill)" />
          <motion.path
            d="M0 52C18 46 28 50 46 38S78 30 100 34 138 14 160 20 200 6 220 8"
            fill="none"
            stroke="#3b82a0"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
          <circle cx="220" cy="8" r="4.5" fill="#2f7491" className="animate-blink" />
        </svg>
      </div>
      <div className="rounded-2xl bg-white p-3 shadow-soft">
        <div className="mb-2 text-[10px] font-extrabold uppercase tracking-wide text-ink-500">This week</div>
        <div className="flex h-16 items-end justify-between gap-1.5">
          {bars.map((h, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <motion.div
                className={`w-full rounded-lg ${i === 6 ? 'bg-tangerine' : 'bg-moss-soft'}`}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.1 + i * 0.07 }}
              />
              <span className="text-[8px] font-extrabold text-ink-500">{days[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center justify-between rounded-2xl bg-white px-3 py-2 text-[11px] font-bold shadow-soft">
            <span className="flex items-center gap-2 text-ink-700"><i className={`h-2.5 w-2.5 rounded-full ${r.dot}`} />{r.name}</span>
            <span className="text-ink">{r.amt}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const UNITS = [
  { id: 'rew', name: 'Rewarded video', fill: 92, tone: 'bg-lime', soft: 'bg-lime-soft' },
  { id: 'int', name: 'Interstitial', fill: 81, tone: 'bg-teal', soft: 'bg-teal-soft' },
  { id: 'ban', name: 'Banner', fill: 97, tone: 'bg-moss', soft: 'bg-moss-soft' },
  { id: 'nat', name: 'Native feed', fill: 74, tone: 'bg-ochre', soft: 'bg-ochre-soft' },
]

const AdsScreen = () => {
  const [on, setOn] = useState({ rew: true, int: true, ban: true, nat: false })
  const active = Object.values(on).filter(Boolean).length
  return (
    <div className="space-y-3 px-4 pt-1">
      <ScreenTitle title="Ad units" sub={`${active} of ${UNITS.length} switched on`} />
      <div className="space-y-2">
        {UNITS.map((u, i) => (
          <div key={u.id} className={`rounded-2xl bg-white p-2.5 shadow-soft transition-opacity duration-300 ${on[u.id] ? 'opacity-100' : 'opacity-55'}`}>
            <div className="flex items-center gap-2.5">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${u.soft}`}>
                <i className={`h-3.5 w-3.5 rounded-md ${u.tone}`} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[11px] font-extrabold text-ink">{u.name}</div>
                <div className="text-[9px] font-bold text-ink-500">Fill rate {u.fill}%</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on[u.id]}
                aria-label={`Toggle ${u.name}`}
                onClick={() => setOn((s) => ({ ...s, [u.id]: !s[u.id] }))}
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-200 ${on[u.id] ? 'bg-lime' : 'bg-ink-200'}`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 26 }}
                  className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow"
                  style={{ left: on[u.id] ? 18 : 2 }}
                />
              </button>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100">
              <motion.div
                className={`h-full rounded-full ${u.tone}`}
                initial={{ width: 0 }}
                animate={{ width: `${u.fill}%` }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-2xl bg-forest p-3.5 text-white">
        <div className="text-[9px] font-extrabold uppercase tracking-wide text-white/80">Preview: rewarded</div>
        <div className="mt-1 font-display text-[15px] font-semibold leading-tight">Watch a short video for 50 gems</div>
        <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[10px] font-extrabold text-forest-950">
          <Play className="h-3 w-3 fill-current" /> Watch
        </div>
        <div className="absolute -bottom-5 -right-3 h-16 w-16 rounded-full bg-lime/20" />
      </div>
    </div>
  )
}

const InstallsScreen = () => {
  const total = useCountUp(2460, 0)
  const segs = [
    { label: 'Search', pct: 46, color: '#2f7491' },
    { label: 'Social', pct: 34, color: '#3b82a0' },
    { label: 'Display', pct: 20, color: '#3b82a0' },
  ]
  const R = 30
  const CIRC = 2 * Math.PI * R
  let offset = 0
  const funnel = [
    { label: 'Ad views', w: 100, tone: 'bg-moss' },
    { label: 'Taps', w: 62, tone: 'bg-teal' },
    { label: 'Installs', w: 38, tone: 'bg-tangerine' },
    { label: 'Day-1 return', w: 20, tone: 'bg-lime' },
  ]
  return (
    <div className="space-y-3 px-4 pt-1">
      <ScreenTitle title="New installs" sub="Last 7 days" />
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-soft">
        <svg viewBox="0 0 80 80" className="h-[76px] w-[76px] shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r={R} fill="none" stroke="#dde9ee" strokeWidth="12" />
          {segs.map((s, i) => {
            const len = (s.pct / 100) * CIRC
            const el = (
              <motion.circle
                key={s.label}
                cx="40"
                cy="40"
                r={R}
                fill="none"
                stroke={s.color}
                strokeWidth="12"
                strokeDashoffset={-offset}
                initial={{ strokeDasharray: `0 ${CIRC}` }}
                animate={{ strokeDasharray: `${len - 2} ${CIRC - len + 2}` }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: 'easeOut' }}
              />
            )
            offset += len
            return el
          })}
        </svg>
        <div className="min-w-0">
          <div className="font-display text-[26px] font-semibold leading-none text-ink">{total}</div>
          <div className="mb-1 text-[9px] font-bold text-ink-500">installs</div>
          <ul className="space-y-0.5">
            {segs.map((s) => (
              <li key={s.label} className="flex items-center gap-1.5 text-[10px] font-bold text-ink-700">
                <i className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                {s.label} {s.pct}%
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rounded-2xl bg-white p-3 shadow-soft">
        <div className="mb-2 text-[10px] font-extrabold uppercase tracking-wide text-ink-500">Funnel</div>
        <div className="space-y-2">
          {funnel.map((f, i) => (
            <div key={f.label}>
              <div className="mb-0.5 flex justify-between text-[10px] font-bold text-ink-700">
                <span>{f.label}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-ink-100">
                <motion.div
                  className={`h-full rounded-full ${f.tone}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${f.w}%` }}
                  transition={{ duration: 0.8, delay: 0.12 * i, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const SCREENS = { earnings: EarningsScreen, ads: AdsScreen, installs: InstallsScreen }

const PhoneMockup = ({ initialTab = 'earnings', className = '', showTabs = true, autoplay = true }) => {
  const reduce = useReducedMotion()
  const uid = useId()
  const [tab, setTab] = useState(initialTab)
  const [paused, setPaused] = useState(false)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (!autoplay || reduce || paused || touched) return undefined
    const t = setInterval(() => {
      setTab((cur) => TABS[(TABS.findIndex((x) => x.id === cur) + 1) % TABS.length].id)
    }, 5500)
    return () => clearInterval(t)
  }, [autoplay, reduce, paused, touched])

  const choose = (id) => {
    setTouched(true)
    setTab(id)
  }
  const Screen = SCREENS[tab]

  return (
    <div
      className={`mx-auto w-full max-w-[290px] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative">
        {/* side buttons */}
        <span className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-ink-700" aria-hidden="true" />
        <span className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l bg-ink-700" aria-hidden="true" />
        <span className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r bg-ink-700" aria-hidden="true" />
        <div className="rounded-[2.9rem] bg-forest-950 p-[9px] shadow-phone">
          <div className="relative flex h-[510px] flex-col overflow-hidden rounded-[2.3rem] bg-sand">
            <div className="absolute left-1/2 top-2 z-20 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-ink" aria-hidden="true" />
            <div className="flex items-center justify-between px-6 pb-2 pt-2.5 text-[10px] font-extrabold text-ink" aria-hidden="true">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <Signal className="h-3 w-3" />
                <Wifi className="h-3 w-3" />
                <Battery className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden pt-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                >
                  <Screen />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mx-3 mb-3 mt-1 flex items-center justify-around rounded-full bg-white p-1.5 shadow-soft">
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => choose(id)}
                  aria-label={label}
                  aria-pressed={tab === id}
                  className={`grid h-9 w-14 place-items-center rounded-full transition-colors duration-200 ${tab === id ? 'bg-forest text-lime' : 'text-ink-500 hover:text-ink'}`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showTabs && (
        <div className="mt-6 flex justify-center">
          <div role="tablist" aria-label="Preview app screens" className="relative inline-flex rounded-lg border border-forest/25 bg-white p-1">
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => choose(id)}
                className={`relative z-10 rounded-md px-3.5 py-2 font-display text-sm font-semibold transition-colors duration-200 sm:px-4 ${tab === id ? 'text-lime' : 'text-ink-700 hover:text-ink'}`}
              >
                {tab === id && (
                  <motion.span
                    layoutId={`phone-tab-${uid}`}
                    className="absolute inset-0 -z-10 rounded-md bg-forest"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  />
                )}
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className="mt-3 text-center text-xs font-bold text-ink-500">Illustrative demo screens, not real results.</p>
    </div>
  )
}

export default PhoneMockup

import {
  createContext, useContext, useEffect, useId, useRef, useState,
  type CSSProperties, type ReactNode, type PointerEvent as RPointerEvent
} from 'react'
import { useCountUp, useInView, useReveal } from '../hooks'
import { CATEGORIES, type CategoryId } from '../data/site'
import { formatDate, type Article } from '../data/articles'
import type { Lang } from '../lang'
import { useCopy, useLang } from '../i18n'

/* ---------- Логотип ---------- */
export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  return (
    <span className={`logo logo--${size}`} role="img" aria-label="kulikoVcoach">
      <span className="logo-k">kuliko</span>
      <span className="logo-v">V</span>
      <span className="logo-c">coach</span>
    </span>
  )
}

/* ---------- Иконки ---------- */
const PATHS = {
  arrowRight: <><path d="M4 12h15" /><path d="M13 5l7 7-7 7" /></>,
  arrowUp: <><path d="M12 19V5" /><path d="M5 12l7-7 7 7" /></>,
  check: <path d="M4 12l5 5L20 7" />,
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
  timer: <><circle cx="12" cy="13" r="8" /><path d="M12 13V8" /><path d="M9 2h6" /></>,
  medal: <><path d="M8 3h8l-3 7h-2L8 3z" /><circle cx="12" cy="15" r="5" /></>,
  trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0V4z" /><path d="M7 6H4a3 3 0 0 0 3 4" /><path d="M17 6h3a3 3 0 0 1-3 4" /><path d="M12 14v4" /><path d="M8 21c0-2 2-3 4-3s4 1 4 3" /></>,
  flag: <><path d="M5 3v18" /><path d="M5 4h12l-2 4 2 4H5" /></>,
  heart: <path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />,
  moon: <path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z" />,
  flask: <><path d="M9 3h6" /><path d="M10 3v5l-5 9a3 3 0 0 0 3 4h8a3 3 0 0 0 3-4l-5-9V3" /></>,
  brain: <><path d="M12 4a4 4 0 0 0-4 4 4 4 0 0 0-2 7c0 3 3 5 6 5s6-2 6-5a4 4 0 0 0-2-7 4 4 0 0 0-4-4z" /><path d="M12 4v16" /></>,
  chart: <><path d="M4 20h16" /><path d="M7 16v-5" /><path d="M12 16V7" /><path d="M17 16v-8" /></>,
  snow: <><path d="M12 2v20" /><path d="M4 6l16 12" /><path d="M20 6L4 18" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  close: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 5H7a2 2 0 0 0-2 2v8" /></>,
  send: <><path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 20-7z" /></>,
  youtube: <><path d="M22 12s0-4-.5-5.5A3 3 0 0 0 19 4.5C17 4 12 4 12 4s-5 0-7 .5A3 3 0 0 0 2.5 6.5C2 8 2 12 2 12s0 4 .5 5.5A3 3 0 0 0 5 19.5C7 20 12 20 12 20s5 0 7-.5a3 3 0 0 0 2.5-2C22 16 22 12 22 12z" /><path d="M10 9l5 3-5 3V9z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  pin: <><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  chevronLeft: <path d="M15 6l-6 6 6 6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  gauge: <><path d="M4 15a8 8 0 1 1 16 0" /><path d="M12 15l3.5-4.5" /><path d="M4 19h16" /></>,
  calendar: <><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 10h16" /><path d="M8 3v4" /><path d="M16 3v4" /></>,
  angle: <><path d="M4 20L18 6" /><path d="M4 20h16" /><path d="M12 20a8 8 0 0 0-2.3-5.7" /></>,
  pulse: <path d="M3 12h4l2-6 4 12 2-6h6" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
  dumbbell: <><path d="M7 8v8" /><path d="M17 8v8" /><path d="M3 10v4" /><path d="M21 10v4" /><path d="M7 12h10" /></>,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M2 19h20" /></>,
  mountain: <path d="M3 20L10 6l4 7 3-4 4 11H3z" />,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1.2" /></>,
  book: <><path d="M2 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H2V4z" /><path d="M22 4h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h7V4z" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  star: <path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2-5.6 3.2 1.3-6.2L3 9.5l6.3-.7L12 3z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" /></>,
  quote: <><path d="M9 7H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2" /><path d="M19 7h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2" /></>
}

export type IconName = keyof typeof PATHS

export function Icon({ name, size = 20, className = '', strokeWidth = 1.8 }: {
  name: IconName; size?: number; className?: string; strokeWidth?: number
}) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}

/* ---------- Reveal ---------- */
export function Reveal({ children, className = '', delay = 0, variant = '' }: {
  children: ReactNode; className?: string; delay?: number; variant?: '' | 'left' | 'right' | 'scale'
}) {
  const { ref, shown } = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className={`rv ${variant ? 'rv--' + variant : ''} ${shown ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  )
}

/* ---------- Счётчик ---------- */
export function Counter({ to, suffix = '', duration = 1500 }: { to: number; suffix?: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4)
  const val = useCountUp(to, inView, duration)
  return <span ref={ref} className="counter">{val}{suffix}</span>
}

/* ---------- Magnetic ---------- */
export function Magnetic({ children, className = '', onClick, href }: {
  children: ReactNode; className?: string; onClick?: () => void; href?: string
}) {
  const ref = useRef<HTMLElement | null>(null)
  const move = (e: RPointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const dx = Math.max(-9, Math.min(9, (e.clientX - r.left - r.width / 2) * 0.22))
    const dy = Math.max(-7, Math.min(7, (e.clientY - r.top - r.height / 2) * 0.22))
    ref.current.style.transform = `translate(${dx}px, ${dy}px)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  if (href) {
    return (
      <a ref={ref as never} href={href} className={`magnetic ${className}`}
        onPointerMove={move} onPointerLeave={leave} onClick={onClick}>{children}</a>
    )
  }
  return (
    <button ref={ref as never} type="button" className={`magnetic ${className}`}
      onPointerMove={move} onPointerLeave={leave} onClick={onClick}>{children}</button>
  )
}

/* ---------- Заголовок секции ---------- */
export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: string }) {
  return (
    <Reveal className="sec-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="sec-title">{title}</h2>
      {lead && <p className="sec-lead">{lead}</p>}
    </Reveal>
  )
}

/* ---------- Чип категории ---------- */
export function CategoryChip({ cat, withIcon = false }: { cat: CategoryId; withIcon?: boolean }) {
  const c = CATEGORIES[useLang()][cat]
  return (
    <span className="cat-chip" style={{ '--cc': c.color } as CSSProperties}>
      {withIcon && <Icon name={c.icon as IconName} size={13} />}
      {c.label}
    </span>
  )
}

/* ---------- Фигура конькобежца ---------- */
export function Skater({ className = '', tone = '#35E0FF' }: { className?: string; tone?: string }) {
  const uid = useId().replace(/:/g, '')
  const g = `sk${uid}`
  return (
    <svg className={`skater ${className}`} viewBox="0 0 520 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="520" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={tone} />
          <stop offset="1" stopColor="#3E7BFF" />
        </linearGradient>
      </defs>
      <g className="sk-trails" stroke={`url(#${g})`} strokeLinecap="round">
        <path className="trail t1" d="M18 118H150" strokeWidth="3" opacity=".55" />
        <path className="trail t2" d="M6 158H120" strokeWidth="3" opacity=".35" />
        <path className="trail t3" d="M30 198H104" strokeWidth="3" opacity=".22" />
      </g>
      <g stroke={`url(#${g})`} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
        <path d="M340 108C310 122 270 132 232 142" />
        <path d="M322 116C296 104 268 92 240 96" />
        <path d="M336 118C356 134 372 150 392 156" />
        <path d="M236 142L268 186L252 238" />
        <path d="M232 142L156 168L84 196" />
      </g>
      <circle cx="352" cy="86" r="20" fill={`url(#${g})`} />
      <g stroke={tone} strokeWidth="6" strokeLinecap="round">
        <path d="M252 238v10" strokeWidth="5" opacity=".8" />
        <path d="M212 250h92" />
        <path d="M84 196l6 8" strokeWidth="5" opacity=".8" />
        <path d="M40 218l78-32" />
      </g>
      <circle className="sk-glint" cx="304" cy="250" r="3.5" fill="#EAF4FF" />
    </svg>
  )
}

/* ---------- Генеративная обложка статьи ---------- */
function hashSeed(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function CoverArt({ category, seed, num, className = '' }: {
  category: CategoryId; seed: string; num: number; className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const color = CATEGORIES[useLang()][category].color
  const rnd = mulberry32(hashSeed(seed))
  const bg = `bg${uid}`, glow = `gl${uid}`

  let pattern: ReactNode = null
  if (category === 'biomech') {
    pattern = (
      <g>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <line key={i} x1={-40 + i * 72} y1={270} x2={60 + i * 72} y2={-20}
            stroke={color} strokeWidth="2" opacity={0.1 + rnd() * 0.14} />
        ))}
        <path d="M40 210A170 170 0 0 1 330 60" stroke={color} strokeWidth="2.5" strokeDasharray="6 8" opacity=".55" />
        <path d="M60 200L200 160L340 172" stroke={color} strokeWidth="3" opacity=".8" />
        <text x="292" y="132" fontFamily="JetBrains Mono, monospace" fontSize="24" fill={color} opacity=".9">42°</text>
      </g>
    )
  } else if (category === 'physio') {
    const ecg = 'M0 150L70 150L88 150L102 88L122 202L138 128L156 150L226 150L242 150L256 100L274 192L288 138L306 150L400 150'
    pattern = (
      <g>
        {[60, 105, 150, 195].map(y => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#EAF4FF" opacity=".05" />)}
        <path d={ecg} stroke={color} strokeWidth="6" opacity=".35" filter={`url(#${glow})`} />
        <path d={ecg} stroke={color} strokeWidth="2.5" />
        <circle cx="102" cy="88" r="4" fill={color} />
        <circle cx="256" cy="100" r="4" fill={color} />
      </g>
    )
  } else if (category === 'recovery') {
    pattern = (
      <g>
        {[120, 90, 60].map((r, i) => (
          <circle key={r} cx="300" cy="95" r={r} stroke={color} strokeWidth="1.5" opacity={0.1 + i * 0.09} />
        ))}
        <path d="M150 60A60 60 0 1 0 192 162A48 48 0 0 1 150 60Z" fill={color} opacity=".5" />
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} cx={30 + rnd() * 340} cy={20 + rnd() * 210} r={1 + rnd() * 1.6} fill="#EAF4FF" opacity={0.25 + rnd() * 0.4} />
        ))}
      </g>
    )
  } else if (category === 'nutrition') {
    const hex = (cx: number, cy: number, r: number) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 6
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
      }).join(' ')
    pattern = (
      <g>
        {Array.from({ length: 6 }, (_, k) => {
          const a = (Math.PI / 3) * k
          return <polygon key={k} points={hex(200 + 80 * Math.cos(a), 125 + 64 * Math.sin(a), 34)}
            stroke={color} strokeWidth="1.6" fill={color} opacity={0.35 + rnd() * 0.3} fillOpacity=".14" />
        })}
        <polygon points={hex(200, 125, 36)} stroke={color} strokeWidth="2" fill={color} fillOpacity=".28" />
      </g>
    )
  } else if (category === 'mind') {
    pattern = (
      <g>
        {[100, 80, 60, 40, 20].map((r, i) => (
          <circle key={r} cx="200" cy="125" r={r} stroke={color} strokeWidth="1.4" opacity={0.08 + i * 0.06} />
        ))}
        <path d="M200 15V235M90 125H310" stroke={color} opacity=".18" />
        <circle cx="200" cy="125" r="5" fill={color} />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={40 + rnd() * 320} cy={25 + rnd() * 200} r={1.4 + rnd() * 1.6}
            fill={i === 3 ? '#FFB020' : '#EAF4FF'} opacity={0.25 + rnd() * 0.35} />
        ))}
      </g>
    )
  } else {
    const phases = ['#3E7BFF', '#3E7BFF', '#3E7BFF', '#3E7BFF', '#FFB020', '#FFB020', '#FFB020', '#FF3B5C', '#FF3B5C', '#FF3B5C', '#35E0FF', '#35E0FF']
    pattern = (
      <g>
        {phases.map((c, i) => {
          const h = 40 + rnd() * 140
          return <rect key={i} x={30 + i * 30} y={210 - h} width="18" height={h} rx="3" fill={c} opacity=".8" />
        })}
        <path d="M20 210H380" stroke="#EAF4FF" opacity=".25" />
      </g>
    )
  }

  return (
    <svg className={`cover-art ${className}`} viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="400" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity=".2" />
          <stop offset=".55" stopColor="#0A1424" stopOpacity="0" />
          <stop offset="1" stopColor="#3E7BFF" stopOpacity=".12" />
        </linearGradient>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="400" height="250" fill="#0A1424" />
      <rect width="400" height="250" fill={`url(#${bg})`} />
      {pattern}
      <text x="384" y="236" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="86" fontWeight="600"
        fill="none" stroke={color} strokeWidth="1" opacity=".2">
        {String(num).padStart(2, '0')}
      </text>
      <path d="M14 14h14M14 14v14M386 236h-14M386 236v-14" stroke="#EAF4FF" opacity=".3" />
    </svg>
  )
}

/* ---------- Карточка статьи ---------- */
export function BlogCard({ a, num, featured = false }: { a: Article; num: number; featured?: boolean }) {
  const lang = useLang()
  const copy = useCopy()
  const body = a[lang]
  return (
    <a href={`#${lang === 'en' ? '/en' : ''}/blog/${a.slug}`} className={`bcard ${featured ? 'bcard--featured' : ''}`} data-hover>
      <div className="bcard-cover">
        <CoverArt category={a.category} seed={a.slug} num={num} />
        {a.featured && <span className="bcard-flag">{copy.blog.featured}</span>}
      </div>
      <div className="bcard-body">
        <div className="bcard-top">
          <CategoryChip cat={a.category} />
          <span className="bcard-min">{a.minutes} {copy.blog.min}</span>
        </div>
        <h3 className="bcard-title">{body.title}</h3>
        <p className="bcard-excerpt">{body.excerpt}</p>
        <div className="bcard-meta">
          <span>{formatDate(a.date, lang)}</span>
          <span className="bcard-arrow">{copy.blog.read} <Icon name="arrowRight" size={15} /></span>
        </div>
      </div>
    </a>
  )
}

/* ---------- Tilt-карточка ---------- */
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement | null>(null)
  const inner = useRef<HTMLDivElement | null>(null)
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !outer.current || !inner.current) return
    const r = outer.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    inner.current.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg) translateY(-4px)`
    outer.current.style.setProperty('--mx', `${px * 100}%`)
    outer.current.style.setProperty('--my', `${py * 100}%`)
    outer.current.classList.add('tilting')
  }
  const leave = () => {
    if (inner.current) inner.current.style.transform = ''
    outer.current?.classList.remove('tilting')
  }
  return (
    <div ref={outer} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div ref={inner} className="tilt-inner">{children}</div>
    </div>
  )
}

/* ---------- Тосты ---------- */
type Toast = { id: number; msg: string; leaving?: boolean }
const ToastCtx = createContext<{ push: (msg: string) => void }>({ push: () => {} })
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const timers = useRef<number[]>([])
  useEffect(() => () => { timers.current.forEach(t => window.clearTimeout(t)) }, [])
  const push = (msg: string) => {
    const id = Date.now() + Math.random()
    setToasts(ts => [...ts.slice(-2), { id, msg }])
    timers.current.push(window.setTimeout(() => {
      setToasts(ts => ts.map(t => t.id === id ? { ...t, leaving: true } : t))
    }, 2600))
    timers.current.push(window.setTimeout(() => {
      setToasts(ts => ts.filter(t => t.id !== id))
    }, 2950))
  }
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.leaving ? 'leaving' : ''}`}>
            <Icon name="check" size={16} className="toast-icon" />
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}
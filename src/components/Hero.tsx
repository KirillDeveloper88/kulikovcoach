import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'
import { go } from '../router'
import { useReducedMotion } from '../hooks'
import { useCopy, useLang } from '../i18n'
import { Counter, Icon, Magnetic, type IconName } from './ui'
import photoSm from '../assets/korkina-cut-760.webp'
import photoMd from '../assets/korkina-cut-1100.webp'
import photoLg from '../assets/korkina-cut.webp'

/* ---------- Canvas: ледяная крошка и скоростные штрихи ---------- */
function IceCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const parent = canvas.parentElement
    if (!ctx || !parent) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    type P = { x: number; y: number; z: number; len: number; sp: number; c: string; a: number; vy: number }
    let w = 0, h = 0, raf = 0, running = false, last = 0, inView = true
    let parts: P[] = []
    let streaks: { x: number; y: number; life: number; len: number }[] = []
    const COLORS = ['53,224,255', '62,123,255', '234,244,255', '157,107,255']
    const pick = () => Math.random() < 0.05 ? '255,176,32' : COLORS[Math.floor(Math.random() * COLORS.length)]

    const drawShard = (p: P) => {
      ctx.strokeStyle = `rgba(${p.c},${(p.a * p.z).toFixed(3)})`
      ctx.lineWidth = p.z * 1.6
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x + p.len * p.z, p.y - p.len * p.z * 0.14)
      ctx.stroke()
    }
    const drawStatic = () => { ctx.clearRect(0, 0, w, h); parts.forEach(drawShard) }

    const resize = () => {
      const r = parent.getBoundingClientRect()
      w = r.width; h = r.height
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(120, Math.round((w * h) / 16000))
      parts = Array.from({ length: n }, () => {
        const z = 0.3 + Math.random() * 0.7
        return { x: Math.random() * w, y: Math.random() * h, z, len: 6 + Math.random() * 22, sp: 0.4 + z * 2.4, c: pick(), a: 0.12 + Math.random() * 0.5, vy: 0 }
      })
      if (reduced) drawStatic()
    }

    const frame = (dt: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.x -= p.sp * dt * 60
        p.y += p.vy * dt * 60
        p.vy *= 0.92
        if (p.x < -30) { p.x = w + 30; p.y = Math.random() * h }
        if (p.y < -20) p.y = h + 10
        if (p.y > h + 20) p.y = -10
        drawShard(p)
      }
      streaks = streaks.filter(s => s.life > 0)
      for (const s of streaks) {
        s.life -= dt * 1.8
        s.x -= 14 * dt * 60
        const a = Math.max(0, s.life) * 0.5
        const g = ctx.createLinearGradient(s.x - s.len, 0, s.x, 0)
        g.addColorStop(0, 'rgba(53,224,255,0)')
        g.addColorStop(1, `rgba(234,244,255,${a.toFixed(3)})`)
        ctx.strokeStyle = g
        ctx.lineWidth = 1.4
        ctx.beginPath(); ctx.moveTo(s.x - s.len, s.y); ctx.lineTo(s.x, s.y); ctx.stroke()
      }
    }
    const loop = (t: number) => {
      if (!running) { raf = 0; return }
      const dt = Math.min(0.04, (t - last) / 1000 || 0.016)
      last = t
      frame(dt)
      raf = requestAnimationFrame(loop)
    }
    const start = () => { if (reduced || running) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop) }
    const stop = () => { running = false; if (raf) { cancelAnimationFrame(raf); raf = 0 } }

    let px = 0, py = 0
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      if (Math.hypot(x - px, y - py) > 26) {
        px = x; py = y
        if (streaks.length < 24) streaks.push({ x, y: y + (Math.random() * 10 - 5), life: 1, len: 60 + Math.random() * 90 })
      }
      for (const p of parts) {
        const dx = p.x - x, dy = p.y - y
        if (dx * dx + dy * dy < 12000) p.vy += dy > 0 ? 0.4 : -0.4
      }
    }
    const io = new IntersectionObserver(([en]) => {
      inView = en.isIntersecting
      if (inView && !document.hidden) start(); else stop()
    }, { threshold: 0.05 })
    const onVis = () => { if (document.hidden) stop(); else if (inView) start() }
    const ro = new ResizeObserver(resize)

    resize()
    ro.observe(parent)
    io.observe(canvas)
    document.addEventListener('visibilitychange', onVis)
    parent.addEventListener('pointermove', onMove, { passive: true })
    if (!reduced) start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      parent.removeEventListener('pointermove', onMove)
    }
  }, [])
  return <canvas ref={ref} className="ice-canvas" aria-hidden="true" />
}

/* ---------- Бегущая строка ---------- */
function Ticker() {
  const c = useCopy()
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map(k => (
          <div className="ticker-half" key={k}>
            {c.ticker.map((t, i) => (
              <span className="ticker-item" key={i}><span className="ti">{t}</span><span className="ts">✦</span></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Подгонка строк заголовка по ширине ----------
   Ширину меряем на скрытой копии строки при эталонном кегле, поэтому сама
   строка не «прыгает» и замер не зависит от анимаций, шрифта и ширины экрана.
   Слушаем resize окна, а не ResizeObserver: подгонка меняет высоту заголовка,
   и наблюдатель за собственным размером зацикливал бы кадры. */
function useFitTitle(ref: React.RefObject<HTMLHeadingElement | null>, key: string) {
  useLayoutEffect(() => {
    const h1 = ref.current
    if (!h1) return
    let width = 0
    let raf = 0

    const fit = () => {
      raf = 0
      const w = h1.clientWidth
      if (!w || w === width) return
      width = w

      for (const line of Array.from(h1.children) as HTMLElement[]) {
        if (!line.classList.contains('line')) continue

        const probe = line.cloneNode(true) as HTMLElement
        probe.setAttribute('aria-hidden', 'true')
        probe.style.cssText =
          'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;' +
          'font-size:100px;white-space:nowrap;margin:0'
        h1.appendChild(probe)

        const last = probe.lastElementChild
        const natural = last
          ? last.getBoundingClientRect().right - probe.getBoundingClientRect().left
          : 0
        probe.remove()

        if (natural > 0) {
          line.style.fontSize = `${((100 * w) / natural).toFixed(2)}px`
        }
      }
    }

    const schedule = () => { if (!raf) raf = requestAnimationFrame(fit) }

    schedule()
    document.fonts?.ready.then(() => { width = 0; schedule() }).catch(() => {})

    window.addEventListener('resize', schedule)
    window.addEventListener('orientationchange', schedule)
    return () => {
      window.removeEventListener('resize', schedule)
      window.removeEventListener('orientationchange', schedule)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, key])
}

/* ---------- Hero ---------- */
export function Hero() {
  const c = useCopy()
  const lang = useLang()
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement | null>(null)
  const ghost = useRef<HTMLDivElement | null>(null)
  const title = useRef<HTMLHeadingElement | null>(null)

  useFitTitle(title, lang)

  useEffect(() => {
    if (reduced) return
    // Параллакс включаем только в двухколоночной раскладке (десктоп).
    // На мобильном сцена стоит внизу hero, и сдвиг вниз уводит фото
    // с бейджами под бегущую строку — там эффект отключаем.
    const wide = window.matchMedia('(min-width: 1101px)')
    let raf = 0

    const upd = () => {
      raf = 0
      const y = window.scrollY
      if (!wide.matches || y > window.innerHeight * 1.2) {
        if (stage.current) stage.current.style.transform = ''
        if (ghost.current) ghost.current.style.transform = ''
        return
      }
      if (stage.current) stage.current.style.transform = `translateY(${y * 0.1}px)`
      if (ghost.current) ghost.current.style.transform = `translateY(${y * 0.18}px)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(upd) }
    const onResize = () => { if (!raf) raf = requestAnimationFrame(upd) }

    window.addEventListener('scroll', onScroll, { passive: true })
    wide.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      wide.removeEventListener('change', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section className="hero" id="top">
      <IceCanvas />
      <div className="hero-ghost" ref={ghost} aria-hidden="true">0.01</div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="pulse-dot" /> {c.hero.eyebrow}</p>
            <h1 className="hero-title" ref={title}>
              <span className="line">
                {c.hero.words1.map((w, i) => (
                  <span className={w === '—' ? 'w w-dash' : 'w'} key={w + i}>
                    <span style={{ '--i': i } as CSSProperties}>{w}</span>
                  </span>
                ))}
              </span>
              <span className="line line-grad">
                {c.hero.words2.map((w, i) => (
                  <span className="w" key={w + i}><span style={{ '--i': i + 2 } as CSSProperties}>{w}</span></span>
                ))}
              </span>
            </h1>
          <p className="hero-sub">{c.hero.sub}</p>
          <div className="hero-cta">
            <Magnetic className="btn btn--primary" onClick={() => go('/', 'contact', lang)}>
              {c.hero.ctaPrimary} <Icon name="arrowRight" size={17} />
            </Magnetic>
            <a className="btn btn--ghost" href={`#${lang === 'en' ? '/en' : ''}/blog`}>
              {c.hero.ctaBlog} <Icon name="book" size={17} />
            </a>
          </div>
          <div className="hero-stats">
            {c.heroStats.map(s => (
              <div className="hs" key={s.label}>
                <span className="hs-num"><Counter to={s.value} /></span>
                <span className="hs-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-stage" ref={stage}>
          <div className="hero-photo">
            <div className="hero-photo-frame">
              {/* кольцо и свечение живут внутри обёртки фото — центрируются по ней */}
              <div className="hero-photo-aura" aria-hidden="true">
                <svg className="hero-ring" viewBox="0 0 560 560">
                  <circle cx="280" cy="280" r="252" fill="none" stroke="rgba(126,178,255,.18)" strokeWidth="1.5" strokeDasharray="3 10" />
                  <circle cx="280" cy="280" r="208" fill="none" stroke="rgba(53,224,255,.14)" strokeWidth="1" />
                  {Array.from({ length: 12 }, (_, i) => {
                    const a = (Math.PI / 6) * i
                    const x1 = 280 + 240 * Math.cos(a), y1 = 280 + 240 * Math.sin(a)
                    const x2 = 280 + 252 * Math.cos(a), y2 = 280 + 252 * Math.sin(a)
                    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(53,224,255,.4)" strokeWidth="2" />
                  })}
                </svg>
              </div>
              <div className="hero-photo-glow" aria-hidden="true" />
              <span className="hero-photo-tag">{c.hero.photo.tag}</span>
              <img
                className="hero-photo-img"
                src={photoMd}
                srcSet={`${photoSm} 760w, ${photoMd} 1100w, ${photoLg} 1500w`}
                sizes="(max-width: 1100px) 92vw, 540px"
                width={1500}
                height={1412}
                alt={`${c.hero.photo.name} — ${c.hero.photo.role}`}
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="hero-photo-cap">
              <i aria-hidden="true" />
              <div>
                <b>{c.hero.photo.name}</b>
                <span>{c.hero.photo.role}</span>
              </div>
              <div className="hero-photo-pb">
                <b>{c.hero.photo.best}</b>
                <span>{c.hero.photo.bestLabel}</span>
              </div>
            </div>
          </div>
          {c.hero.badges.map((b, i) => (
            <div key={b.value} className={`hero-badge hb-${i + 1}`}>
              <Icon name={b.icon as IconName} size={18} />
              <div><b>{b.value}</b><span>{b.label}</span></div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true"><span>SCROLL</span><i /></div>
      <Ticker />
    </section>
  )
}
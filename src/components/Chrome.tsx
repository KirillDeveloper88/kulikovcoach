import { useEffect, useRef, useState } from 'react'
import { go, link, switchLang, type Route } from '../router'
import { useActiveSection, useBodyLock, usePointerFine, useReducedMotion, useScrolled } from '../hooks'
import { LANGS, LANG_LABEL } from '../lang'
import { CATEGORIES, navLabel } from '../data/site'
import { useCopy, useLang } from '../i18n'
import { Icon, Logo } from './ui'

const SECTION_IDS = ['about', 'achievements', 'programs', 'method', 'spotlight', 'athletes', 'reviews', 'science', 'contact']

/* ---------- Переключатель языка ---------- */
export function LangSwitch({ className = '' }: { className?: string }) {
  const lang = useLang()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Language / Язык">
      {LANGS.map(l => (
        <button key={l} type="button" lang={l} aria-pressed={l === lang}
          className={`lang-btn ${l === lang ? 'active' : ''}`}
          onClick={() => l !== lang && switchLang(l)}>
          {LANG_LABEL[l]}
        </button>
      ))}
    </div>
  )
}

/* ---------- Навигация ---------- */
export function Navbar({ route }: { route: Route }) {
  const c = useCopy()
  const lang = useLang()
  const scrolled = useScrolled(24)
  const active = useActiveSection(SECTION_IDS, route.path === '/')
  const [open, setOpen] = useState(false)
  useBodyLock(open)
  const onBlog = route.path.startsWith('/blog')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => { setOpen(false) }, [route.full])

  const jump = (id: string) => { setOpen(false); go('/', id, lang) }
  const nav = ['about', 'achievements', 'programs', 'athletes'] as const

  return (
    <>
      <header className={`nav ${scrolled || open ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href={link('/', lang)} className="nav-logo" aria-label="Kulikov Coach — home"
            onClick={e => { e.preventDefault(); setOpen(false); go('/', undefined, lang) }}>
            <Logo />
          </a>
          <nav className="nav-links" aria-label={c.ui2.mainNav}>
            {nav.map(id => (
              <button key={id} type="button"
                className={`nav-link ${active === id ? 'active' : ''}`}
                onClick={() => jump(id)}>{navLabel(id, lang)}</button>
            ))}
            <a href={link('/blog', lang)} className={`nav-link ${onBlog ? 'active' : ''}`}>{c.ui.book}</a>
          </nav>
          <div className="nav-right">
            <LangSwitch />
            <button type="button" className="btn btn--primary btn--sm nav-cta" onClick={() => jump('contact')}>
              {c.ui.write} <Icon name="arrowRight" size={15} />
            </button>
            <button type="button" className={`burger ${open ? 'open' : ''}`}
              aria-label={open ? c.ui2.menuClose : c.ui2.menuOpen} aria-expanded={open}
              onClick={() => setOpen(o => !o)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav className="menu-links" aria-label={c.ui2.mobileNav}>
          {(['about', 'achievements', 'programs', 'athletes', 'contact'] as const).map((id, i) => (
            <button key={id} type="button" tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
              onClick={() => jump(id)}>{navLabel(id, lang)}</button>
          ))}
          <a href={link('/blog', lang)} tabIndex={open ? 0 : -1}
            style={{ transitionDelay: open ? `${120 + 5 * 60}ms` : '0ms' }}
            onClick={() => setOpen(false)}>{c.ui.book}</a>
        </nav>
        <div className="menu-foot">
          <a href="https://t.me/kulikovcoach" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            <Icon name="send" size={17} /> @kulikovcoach
          </a>
          <div className="menu-foot-right">
            <LangSwitch />
            <span className="menu-est">{c.ui2.est}</span>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Интро ---------- */
export function Intro() {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<'show' | 'leave' | 'done'>(reduced ? 'done' : 'show')
  useEffect(() => {
    if (phase === 'show') {
      const t = window.setTimeout(() => setPhase('leave'), 1350)
      return () => window.clearTimeout(t)
    }
    if (phase === 'leave') {
      const t = window.setTimeout(() => setPhase('done'), 700)
      return () => window.clearTimeout(t)
    }
  }, [phase])
  if (phase === 'done') return null
  return (
    <div className={`intro ${phase === 'leave' ? 'leave' : ''}`} aria-hidden="true">
      <div className="intro-inner">
        <svg className="intro-v" viewBox="0 0 120 120" fill="none">
          <path className="iv1" d="M24 22L54 98" stroke="#35E0FF" strokeWidth="11" strokeLinecap="round" />
          <path className="iv2" d="M96 22L66 98" stroke="#3E7BFF" strokeWidth="11" strokeLinecap="round" />
        </svg>
        <div className="intro-word"><Logo size="lg" /></div>
        <p className="intro-tag">SPEED IS A SCIENCE</p>
        <div className="intro-line"><i /></div>
      </div>
    </div>
  )
}

/* ---------- Кастомный курсор ---------- */
export function Cursor() {
  const fine = usePointerFine()
  const reduced = useReducedMotion()
  const dot = useRef<HTMLDivElement | null>(null)
  const ring = useRef<HTMLDivElement | null>(null)
  const enabled = fine && !reduced

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-cursor')
    let tx = -100, ty = -100, rx = -100, ry = -100, raf = 0, shown = false
    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      if (!shown) { shown = true; rx = tx; ry = ty; if (dot.current) dot.current.style.opacity = '1'; if (ring.current) ring.current.style.opacity = '1' }
      if (dot.current) dot.current.style.transform = `translate(${tx}px, ${ty}px)`
    }
    const onOver = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.('a, button, [data-hover], input, select, textarea, label, summary')
      ring.current?.classList.toggle('is-hover', !!t)
    }
    const onLeave = () => { shown = false; if (dot.current) dot.current.style.opacity = '0'; if (ring.current) ring.current.style.opacity = '0' }
    const loop = () => {
      rx += (tx - rx) * 0.16; ry += (ty - ry) * 0.16
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

/* ---------- Наверх ---------- */
export function BackToTop() {
  const c = useCopy()
  const show = useScrolled(700)
  const reduced = useReducedMotion()
  return (
    <button type="button" className={`backtop ${show ? 'show' : ''}`} aria-label={c.ui2.backTop}
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}>
      <Icon name="arrowUp" size={18} />
    </button>
  )
}

/* ---------- Футер ---------- */
export function Footer() {
  const c = useCopy()
  const lang = useLang()
  const year = new Date().getFullYear()
  const articleCat = CATEGORIES[lang]
  const blogLink = (cat?: string) => `#${lang === 'en' ? '/en' : ''}/blog${cat ? `?cat=${cat}` : ''}`
  const cats: { id: string; label: string }[] = [
    { id: 'biomech', label: articleCat.biomech.label },
    { id: 'physio', label: articleCat.physio.label },
    { id: 'recovery', label: articleCat.recovery.label },
    { id: 'method', label: articleCat.method.label }
  ]
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href={link('/', lang)} onClick={e => { e.preventDefault(); go('/', undefined, lang) }} aria-label="Kulikov Coach">
            <Logo size="lg" />
          </a>
          <p>{c.footer.about}</p>
          <div className="footer-socials">
            <a href="https://t.me/kulikovcoach" target="_blank" rel="noreferrer" aria-label="Telegram"><Icon name="send" size={18} /></a>
            <a href="https://youtube.com/@kulikovcoach" target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={18} /></a>
            <a href="mailto:coach@kulikovcoach.ru" aria-label="Email"><Icon name="mail" size={18} /></a>
          </div>
          <LangSwitch className="lang-switch--footer" />
        </div>
        <nav className="footer-col" aria-label={c.footer.sections}>
          <h4>{c.footer.sections}</h4>
          {(['about', 'achievements', 'programs', 'athletes', 'contact'] as const).map(id => (
            <button key={id} type="button" onClick={() => go('/', id, lang)}>{navLabel(id, lang)}</button>
          ))}
        </nav>
        <nav className="footer-col" aria-label={c.footer.programs}>
          <h4>{c.footer.programs}</h4>
          {c.programs.map(p => (
            <button key={p.id} type="button" onClick={() => go('/', 'programs', lang)}>{p.title}</button>
          ))}
        </nav>
        <nav className="footer-col" aria-label={c.footer.science}>
          <h4>{c.footer.science}</h4>
          <a href={blogLink()}>{c.footer.allArticles}</a>
          {cats.map(cat => <a key={cat.id} href={blogLink(cat.id)}>{cat.label}</a>)}
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Kulikov Coach · {c.footer.rights}</span>
        <span className="footer-motto">{c.footer.motto}</span>
      </div>
    </footer>
  )
}

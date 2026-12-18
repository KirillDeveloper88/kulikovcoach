import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { go, prefersReduced } from '../router'
import { useReducedMotion } from '../hooks'
import { ARTICLES } from '../data/articles'
import { Rich, useCopy, useLang } from '../i18n'
import {
  BlogCard, Counter, Icon, Logo, Reveal, SectionHead, Skater, TiltCard, useToast, type IconName
} from './ui'

const acc = (c: string) => ({ '--acc': c } as CSSProperties)

/* ---------- О тренере ---------- */
export function About() {
  const c = useCopy()
  return (
    <section id="about" className="section section-about" style={acc('#35E0FF')}>
      <div className="container about-grid">
        <Reveal className="about-left" variant="left">
          <div className="coach-card">
            <div className="coach-top">
              <Logo size="lg" />
              <span className="coach-est">EST. 2008</span>
            </div>
            <h3 className="coach-name">{c.about.name}</h3>
            <p className="coach-role">{c.about.role}</p>
            <div className="coach-chips">
              {c.about.chips.map(chip => <span key={chip}>{chip}</span>)}
            </div>
            <div className="coach-facts">
              {c.about.facts.map(f => (
                <div key={f.label}><b>{f.value}</b><span>{f.label}</span></div>
              ))}
            </div>
          </div>
        </Reveal>
        <div className="about-right">
          <SectionHead eyebrow={c.about.eyebrow} title={<Rich text={c.about.title} />} />
          <Reveal delay={100}>
            <p className="about-lead">{c.about.lead}</p>
            {c.about.paragraphs.map(p => <p className="about-p" key={p}>{p}</p>)}
          </Reveal>
          <div className="principles">
            {c.principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="principle">
                <span className="principle-icon"><Icon name={p.icon as IconName} size={20} /></span>
                <div><h4>{p.title}</h4><p>{p.text}</p></div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="about-quote">
            <span className="q-mark">«</span>
            <p>{c.about.quote}</p>
            <cite>{c.about.quoteCite}</cite>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Достижения ---------- */
export function Achievements() {
  const c = useCopy()
  return (
    <section id="achievements" className="section section-ach" style={acc('#FFB020')}>
      <div className="container">
        <SectionHead eyebrow={c.achievements.eyebrow} title={<Rich text={c.achievements.title} />}
          lead={c.achievements.lead} />
        <div className="stats-band">
          {c.achievements.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="stat-cell">
              <span className="stat-icon"><Icon name={s.icon as IconName} size={22} /></span>
              <span className="stat-value"><Counter to={s.value} duration={1700} /></span>
              <span className="stat-label">{s.label}</span>
              <span className="stat-sub">{s.sub}</span>
            </Reveal>
          ))}
        </div>
        <div className="timeline">
          {c.achievements.milestones.map((m, i) => (
            <Reveal key={m.year} delay={80} className={`tl-item ${i % 2 ? 'tl-right' : 'tl-left'}`}
              variant={i % 2 ? 'right' : 'left'}>
              <div className="tl-dot" />
              <div className="tl-card">
                <span className="tl-year">{m.year}</span>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Программы ---------- */
export function Programs({ onPick }: { onPick: (id: string) => void }) {
  const c = useCopy()
  const lang = useLang()
  const toast = useToast()
  const pick = (id: string, title: string) => {
    onPick(id)
    toast.push(c.programsSection.toast(title))
    go('/', 'contact', lang)
  }
  return (
    <section id="programs" className="section section-programs" style={acc('#3E7BFF')}>
      <div className="container">
        <SectionHead eyebrow={c.programsSection.eyebrow} title={<Rich text={c.programsSection.title} />}
          lead={c.programsSection.lead} />
        <div className="programs-grid">
          {c.programs.map((p, i) => (
            <Reveal key={p.id} delay={i * 70} className={`program-card ${p.featured ? 'program-card--featured' : ''}`}>
              <div style={acc(p.accent)} className="program-inner">
                {p.featured && <span className="program-flag">{c.programsSection.flag}</span>}
                <span className="program-icon"><Icon name={p.icon as IconName} size={24} /></span>
                <h3>{p.title}</h3>
                <p className="program-desc">{p.desc}</p>
                <ul className="program-feats">
                  {p.features.map(f => <li key={f}><Icon name="check" size={14} />{f}</li>)}
                </ul>
                <div className="program-meta"><span>{p.format}</span><span>{p.level}</span></div>
                <button type="button" className="program-cta" onClick={() => pick(p.id, p.title)}>
                  {c.programsSection.cta} <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Методика: визуализации ---------- */
function MethodVisual({ kind }: { kind: string }) {
  const v = useCopy().methodVisual
  if (kind === 'diagnose') {
    const bars = [
      { label: v.legend[0], v: 84 }, { label: v.legend[1], v: 62 },
      { label: v.legend[2], v: 78 }, { label: v.legend[3], v: 71 }
    ]
    return (
      <div className="mv-bars">
        <p className="mv-caption">{v.diagnosis}</p>
        {bars.map((b, i) => (
          <div className="mv-bar" key={b.label + i}>
            <div className="mv-bar-head"><span>{b.label}</span><b>{b.v}%</b></div>
            <div className="mv-track"><i style={{ '--w': `${b.v}%`, '--bd': `${i * 140}ms` } as CSSProperties} /></div>
          </div>
        ))}
      </div>
    )
  }
  if (kind === 'period') {
    const phases = ['#3E7BFF', '#3E7BFF', '#3E7BFF', '#3E7BFF', '#3E7BFF', '#3E7BFF', '#FFB020', '#FFB020', '#FFB020', '#FFB020', '#FFB020', '#FF3B5C', '#FF3B5C', '#FF3B5C', '#FF3B5C', '#FF3B5C', '#35E0FF', '#35E0FF', '#35E0FF', '#35E0FF']
    const hs = [40, 52, 60, 66, 70, 62, 55, 60, 66, 70, 64, 58, 66, 74, 80, 70, 52, 44, 38, 90]
    const colors = ['#3E7BFF', '#FFB020', '#FF3B5C', '#35E0FF']
    return (
      <div className="mv-period">
        <p className="mv-caption">{v.period}</p>
        <svg viewBox="0 0 400 170" aria-hidden="true">
          {hs.map((h, i) => (
            <rect key={i} className="mv-pbar" x={10 + i * 19.5} y={150 - h} width="13" height={h} rx="3"
              fill={phases[i]} style={{ '--bd': `${i * 45}ms` } as CSSProperties} />
          ))}
          <path d="M6 150H394" stroke="rgba(234,244,255,.25)" />
        </svg>
        <div className="mv-legend">
          {v.legend.map((l, i) => <span key={l}><i style={{ background: colors[i] }} />{l}</span>)}
        </div>
      </div>
    )
  }
  if (kind === 'tech') {
    return (
      <div className="mv-tech">
        <p className="mv-caption">{v.tech}</p>
        <svg viewBox="0 0 400 190" aria-hidden="true">
          <path d="M20 160H380" stroke="rgba(234,244,255,.3)" strokeWidth="2" />
          <path d="M60 160h120" stroke="#35E0FF" strokeWidth="5" strokeLinecap="round" />
          <path className="mv-force" d="M120 160L305 42" stroke="#FF3B5C" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="230" strokeDashoffset="230" />
          <path d="M295 40l12 1-6 11z" fill="#FF3B5C" />
          <path d="M180 160a60 60 0 0 0-14-38" stroke="#FFB020" strokeWidth="2" fill="none" />
          <text x="196" y="140" fontFamily="JetBrains Mono, monospace" fontSize="22" fill="#FFB020">42°</text>
          <text x="300" y="180" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="rgba(234,244,255,.5)">ICE</text>
        </svg>
      </div>
    )
  }
  return (
    <div className="mv-recovery">
      <p className="mv-caption">{v.recovery}</p>
      <svg viewBox="0 0 400 170" aria-hidden="true">
        {[40, 80, 120].map(y => <line key={y} x1="10" y1={y} x2="390" y2={y} stroke="rgba(234,244,255,.06)" />)}
        <path className="mv-hrv" d="M10 95L40 88L70 100L100 76L130 82L160 60L190 70L220 52L250 96L280 108L310 74L340 58L370 46L390 50"
          stroke="#9D6BFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="560" strokeDashoffset="560" />
        <circle cx="280" cy="108" r="5" fill="#FF3B5C" />
        <circle cx="370" cy="46" r="5" fill="#3DDC97" />
      </svg>
    </div>
  )
}

export function Method() {
  const c = useCopy()
  const tabs = c.method.tabs
  const [tab, setTab] = useState(0)
  const t = tabs[tab]
  return (
    <section id="method" className="section section-method" style={acc('#3DDC97')}>
      <div className="container">
        <SectionHead eyebrow={c.method.eyebrow} title={<Rich text={c.method.title} />} lead={c.method.lead} />
        <Reveal className="method-panel">
          <div className="method-tabs" role="tablist" aria-label={c.method.eyebrow}>
            {tabs.map((m, i) => (
              <button key={m.id} type="button" role="tab" id={`mt-${m.id}`}
                aria-selected={tab === i} aria-controls={`mp-${m.id}`}
                className={`method-tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>
                <Icon name={m.icon as IconName} size={17} /> {m.label}
              </button>
            ))}
          </div>
          <div className="method-content" key={t.id} role="tabpanel" id={`mp-${t.id}`} aria-labelledby={`mt-${t.id}`}>
            <div className="method-text">
              <p>{t.text}</p>
              <div className="method-chips">{t.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
            </div>
            <div className="method-visual"><MethodVisual kind={t.id} /></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Карточка спортсмена ---------- */
function AthleteCard({ a, delay }: { a: ReturnType<typeof useCopy>['athletes'][number]; delay: number }) {
  return (
    <Reveal delay={delay} className={a.featured ? 'athlete-cell athlete-cell--featured' : 'athlete-cell'}>
      <TiltCard className={`athlete-card ${a.featured ? 'athlete-card--featured' : ''}`}>
        <div className="athlete-cover" style={{ '--ac': a.accent } as CSSProperties}>
          <Skater className="athlete-skater" tone={a.accent} />
          <span className="athlete-rank">{a.rank}</span>
        </div>
        <div className="athlete-body">
          <h3>{a.name}</h3>
          <p className="athlete-age">{a.age ? `${a.age} · ` : ''}{a.discipline}</p>
          <p className="athlete-title"><Icon name={a.titleIcon as IconName} size={15} />{a.title}</p>
          <div className="athlete-pb">
            {a.pb.map(p => (
              <div key={p.dist}><span>{p.dist}</span><b>{p.time}</b></div>
            ))}
          </div>
          <p className="athlete-note"><Icon name="chart" size={13} />{a.note}</p>
        </div>
      </TiltCard>
    </Reveal>
  )
}

/* ---------- Спортсменка сезона: Павлова Валерия ---------- */
export function Spotlight() {
  const c = useCopy()
  const s = c.spotlight
  return (
    <section id="spotlight" className="section section-spotlight" style={acc('#9D6BFF')}>
      <div className="container">
        <Reveal className="spotlight-card">
          <div className="spotlight-visual">
            <div className="spotlight-visual-inner">
              <div className="spotlight-glow" aria-hidden="true" />
              <Skater className="spotlight-skater" tone="#9D6BFF" />
              <span className="spotlight-flag"><Icon name="trophy" size={14} />{s.eyebrow}</span>
              <span className="spotlight-medals" aria-hidden="true">
                <i>2025</i><i>2026</i>
              </span>
            </div>
          </div>
          <div className="spotlight-body">
            <h2 className="spotlight-name">{s.name}</h2>
            <p className="spotlight-discipline">{s.discipline}</p>
            <div className="spotlight-badges">
              {s.badges.map(b => (
                <div key={b.label} className="sp-badge">
                  <span>{b.label}</span>
                  <b>{b.value}</b>
                </div>
              ))}
            </div>
            <p className="spotlight-quote"><Icon name="quote" size={18} />{s.quote}</p>
            <div className="spotlight-story">
              {s.story.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <div className="spotlight-facts">
              {s.facts.map(f => (
                <div key={f.label}><span>{f.label}</span><b>{f.value}</b></div>
              ))}
            </div>
            <ol className="spotlight-timeline">
              {s.timeline.map(t => (
                <li key={t.year}><span>{t.year}</span><p>{t.text}</p></li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Спортсмены ---------- */
export function Athletes() {
  const c = useCopy()
  return (
    <section id="athletes" className="section section-athletes" style={acc('#9D6BFF')}>
      <div className="container">
        <SectionHead eyebrow={c.athletesSection.eyebrow} title={<Rich text={c.athletesSection.title} />}
          lead={c.athletesSection.lead} />
        <div className="athletes-grid">
          {c.athletes.map((a, i) => (
            <AthleteCard key={a.name} a={a} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Отзывы ---------- */
export function Testimonials() {
  const c = useCopy()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const n = c.testimonials.length

  useEffect(() => {
    if (paused || reduced) return
    const t = window.setInterval(() => setI(v => (v + 1) % n), 7000)
    return () => window.clearInterval(t)
  }, [paused, reduced, n])

  const t = c.testimonials[i]
  return (
    <section id="reviews" className="section section-reviews" style={acc('#FF3B5C')}>
      <div className="container">
        <SectionHead eyebrow={c.testimonialsSection.eyebrow} title={<Rich text={c.testimonialsSection.title} />} />
        <Reveal className={`carousel ${paused ? 'paused' : ''}`}>
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <span className="carousel-mark">«</span>
            <div className="carousel-body" key={i} aria-live="polite">
              <blockquote>{t.text}</blockquote>
              <p className="carousel-author"><b>{t.author}</b><span>{t.role}</span></p>
            </div>
          </div>
          <div className="carousel-controls">
            <button type="button" className="carousel-arrow" aria-label={c.ui2.prevTestimonial}
              onClick={() => setI(v => (v - 1 + n) % n)}><Icon name="chevronLeft" size={18} /></button>
            <div className="carousel-dots">
              {c.testimonials.map((_, k) => (
                <button key={k} type="button" aria-label={c.ui2.testimonial(k + 1)}
                  className={`dot ${k === i ? 'active' : ''}`} onClick={() => setI(k)}>
                  {k === i && !reduced && <i key={i} style={{ '--dur': '7s' } as CSSProperties} />}
                </button>
              ))}
            </div>
            <button type="button" className="carousel-arrow" aria-label={c.ui2.nextTestimonial}
              onClick={() => setI(v => (v + 1) % n)}><Icon name="chevronRight" size={18} /></button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Превью блога ---------- */
export function BlogPreview() {
  const c = useCopy()
  const lang = useLang()
  const latest = ARTICLES.slice(0, 3)
  return (
    <section id="science" className="section section-preview" style={acc('#35E0FF')}>
      <div className="container">
        <div className="preview-head">
          <SectionHead eyebrow={c.blogSection.eyebrow} title={<Rich text={c.blogSection.title} />}
            lead={c.blogSection.lead} />
          <Reveal delay={150}>
            <a className="btn btn--ghost" href={`#${lang === 'en' ? '/en' : ''}/blog`}>
              {c.blogSection.all} <Icon name="arrowRight" size={16} />
            </a>
          </Reveal>
        </div>
        <div className="preview-grid">
          {latest.map((a, k) => (
            <Reveal key={a.slug} delay={k * 90}>
              <BlogCard a={a} num={ARTICLES.indexOf(a) + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Контакты и заявка ---------- */
export function Contact({ program, onProgramChange }: { program: string; onProgramChange: (v: string) => void }) {
  const c = useCopy()
  const lang = useLang()
  const toast = useToast()
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [level, setLevel] = useState(c.levels[2])
  const [message, setMessage] = useState('')
  const [date, setDate] = useState('')
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({})
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const timer = useRef(0)
  const levels = c.levels
  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => { setLevel(c.levels[2]) }, [c.levels])
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (name.trim().length < 2) errs.name = c.contact.errors.name
    if (contact.trim().length < 5) errs.contact = c.contact.errors.contact
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSending(true)
    timer.current = window.setTimeout(() => {
      try {
        const leads = JSON.parse(localStorage.getItem('kc-leads') || '[]')
        leads.push({ name, contact, level, program, message, date, lang, at: new Date().toISOString() })
        localStorage.setItem('kc-leads', JSON.stringify(leads))
      } catch { /* приватный режим — не критично */ }
      setSending(false)
      setSuccess(true)
      toast.push(c.contact.toast)
    }, 900)
  }

  const programLabel = c.programs.find(p => p.id === program)?.title
  const f = c.contact.form
  return (
    <section id="contact" className="section section-contact" style={acc('#35E0FF')}>
      <div className="container">
        <SectionHead eyebrow={c.contact.eyebrow} title={<Rich text={c.contact.title} />} lead={c.contact.lead} />
        <div className="contact-grid">
          <Reveal className="contact-info" variant="left">
            {c.contact.contacts.map(ci => (
              <div className="ci" key={ci.label}>
                <span className="ci-icon"><Icon name={ci.icon as IconName} size={19} /></span>
                <div>
                  <span className="ci-label">{ci.label}</span>
                  {ci.href
                    ? <a className="ci-value" href={ci.href} target={ci.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{ci.value}</a>
                    : <span className="ci-value">{ci.value}</span>}
                  <span className="ci-hint">{ci.hint}</span>
                </div>
              </div>
            ))}
            <div className="ci-note">
              <Icon name="bolt" size={16} />
              <p>{c.contact.note}</p>
            </div>
          </Reveal>
          <Reveal delay={120} variant="right">
            <div className="form-panel">
              {success ? (
                <div className="form-success">
                  <svg viewBox="0 0 52 52" className="success-check" aria-hidden="true">
                    <circle cx="26" cy="26" r="24" fill="none" stroke="#3DDC97" strokeWidth="2.5" />
                    <path d="M16 27l7 7 14-14" fill="none" stroke="#3DDC97" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h3>{f.successTitle}</h3>
                  <p>{f.successText}{programLabel ? c.contact.successProgram(programLabel) : ''}.</p>
                  <button type="button" className="btn btn--ghost" onClick={() => { setSuccess(false); setMessage('') }}>
                    {f.successAgain}
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="form-grid">
                    <label className={`field ${errors.name ? 'invalid' : ''}`}>
                      <span>{f.name}</span>
                      <input type="text" value={name} placeholder={f.namePh} autoComplete="name"
                        onChange={e => { setName(e.target.value); if (errors.name) setErrors(er => ({ ...er, name: undefined })) }} />
                      {errors.name && <em>{errors.name}</em>}
                    </label>
                    <label className={`field ${errors.contact ? 'invalid' : ''}`}>
                      <span>{f.contact}</span>
                      <input type="text" value={contact} placeholder={f.contactPh} autoComplete="tel"
                        onChange={e => { setContact(e.target.value); if (errors.contact) setErrors(er => ({ ...er, contact: undefined })) }} />
                      {errors.contact && <em>{errors.contact}</em>}
                    </label>
                    <label className="field">
                      <span>{f.level}</span>
                      <select value={level} onChange={e => setLevel(e.target.value)}>
                        {levels.map(l => <option key={l} value={l}>{l}</option>)}
                      </select>
                    </label>
                    <label className="field">
                      <span>{f.program}</span>
                      <select value={program} onChange={e => onProgramChange(e.target.value)}>
                        <option value="">{f.programNone}</option>
                        {c.programs.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                      </select>
                    </label>
                    <label className="field">
                      <span>{f.date}</span>
                      <input type="text" value={date} placeholder={f.datePh} onChange={e => setDate(e.target.value)} />
                    </label>
                    <label className="field field--full">
                      <span>{f.message}</span>
                      <textarea value={message} placeholder={f.messagePh} onChange={e => setMessage(e.target.value)} />
                    </label>
                  </div>
                  <div className="form-foot">
                    <p>{f.disclaimer}</p>
                    <button type="submit" className="btn btn--primary" disabled={sending}>
                      {sending ? <><span className="spinner" /> {f.sending}</> : <>{f.submit} <Icon name="send" size={16} /></>}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Утилита фокуса (используется страницей Home) ---------- */
export function focusContactSoon() {
  if (prefersReduced()) return
  window.setTimeout(() => {
    const el = document.querySelector<HTMLInputElement>('#contact input')
    el?.focus({ preventScroll: true })
  }, 800)
}

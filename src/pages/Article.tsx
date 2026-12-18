import { useEffect, useRef, useState } from 'react'
import { go, link, scrollToId } from '../router'
import { ARTICLES, formatDate, getArticle, type Block } from '../data/articles'
import { useCopy, useLang } from '../i18n'
import { BlogCard, CategoryChip, CoverArt, Icon, Logo, Reveal, useToast } from '../components/ui'
import NotFound from './NotFound'

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case 'lead': return <p key={i} className="lead">{b.text}</p>
    case 'p': return <p key={i}>{b.text}</p>
    case 'h2': return <h2 key={i} id={`s-${i}`}>{b.text}</h2>
    case 'list': {
      const items = b.items.map((it, k) => <li key={k}>{it}</li>)
      return b.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>
    }
    case 'quote': return (
      <blockquote key={i}><p>{b.text}</p>{b.author && <cite>{b.author}</cite>}</blockquote>
    )
    case 'stat': return (
      <div key={i} className="stat-callout">
        <span className="sc-val">{b.value}</span><span className="sc-label">{b.label}</span>
      </div>
    )
    case 'table': return (
      <div key={i} className="table-wrap">
        <table>
          <thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    )
  }
}

export default function Article({ slug }: { slug: string }) {
  const a = getArticle(slug)
  const lang = useLang()
  const c = useCopy()
  const toast = useToast()
  const prose = useRef<HTMLElement | null>(null)
  const bar = useRef<HTMLDivElement | null>(null)
  const [activeH, setActiveH] = useState('')

  useEffect(() => {
    const el = prose.current, b = bar.current
    if (!el || !b) return
    let raf = 0
    const upd = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const nav = 76
      const total = Math.max(1, r.height - window.innerHeight + nav + 240)
      const passed = Math.min(Math.max(nav + 160 - r.top, 0), total)
      b.style.transform = `scaleX(${(passed / total).toFixed(4)})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(upd) }
    upd()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [slug, lang])

  useEffect(() => {
    if (!a || !prose.current) return
    const heads = Array.from(prose.current.querySelectorAll('h2[id]'))
    const ob = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActiveH(e.target.id)
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 })
    heads.forEach(h => ob.observe(h))
    return () => ob.disconnect()
  }, [a, slug, lang])

  if (!a) return <NotFound />

  const body = a[lang]
  const idx = ARTICLES.indexOf(a)
  const toc = body.blocks.map((b, i) => ({ b, i })).filter(x => x.b.type === 'h2') as { b: { type: 'h2'; text: string }; i: number }[]
  const newer = idx > 0 ? ARTICLES[idx - 1] : null
  const older = idx < ARTICLES.length - 1 ? ARTICLES[idx + 1] : null
  let related = ARTICLES.filter(x => x.slug !== a.slug && x.category === a.category).slice(0, 2)
  if (related.length < 2) {
    related = [...related, ...ARTICLES.filter(x => x.slug !== a.slug && !related.includes(x))].slice(0, 2)
  }

  const copyLink = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      toast.push(c.article.copied)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      toast.push(c.article.copied)
    }
  }
  const tgShare = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(body.title)}`
  const blogHref = link('/blog', lang)
  const artHref = (s: string) => `${link('/blog', lang)}/${s}`

  return (
    <div className="article-page">
      <div className="read-progress" ref={bar} aria-hidden="true" />
      <header className="container art-head">
        <a className="back-link" href={blogHref}><Icon name="chevronLeft" size={16} /> {c.article.back}</a>
        <div className="art-meta-top">
          <CategoryChip cat={a.category} withIcon />
          <span>{formatDate(a.date, lang)}</span>
          <span className="dot-sep">·</span>
          <span>{a.minutes} {c.article.minRead}</span>
        </div>
        <h1>{body.title}</h1>
        <div className="art-author">
          <span className="ava"><Logo size="sm" /></span>
          <div><b>{c.about.name}</b><span>{c.article.authorRole}</span></div>
        </div>
      </header>

      <div className="container art-cover">
        <CoverArt category={a.category} seed={a.slug} num={idx + 1} />
      </div>

      {toc.length > 0 && (
        <details className="container toc-inline">
          <summary><Icon name="book" size={15} /> {c.article.tocInline}</summary>
          <ol>{toc.map(x => <li key={x.i}><button type="button" onClick={() => scrollToId(`s-${x.i}`)}>{x.b.text}</button></li>)}</ol>
        </details>
      )}

      <div className="container art-layout">
        <article className="prose" ref={prose}>
          {body.blocks.map(renderBlock)}
        </article>
        <aside className="art-aside">
          <nav className="toc" aria-label={c.article.toc}>
            <h4>{c.article.toc}</h4>
            {toc.map(x => (
              <button key={x.i} type="button" className={activeH === `s-${x.i}` ? 'active' : ''}
                onClick={() => { setActiveH(`s-${x.i}`); scrollToId(`s-${x.i}`) }}>
                {x.b.text}
              </button>
            ))}
          </nav>
          <div className="aside-card">
            <Icon name="bolt" size={18} />
            <p>{c.article.aside}</p>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => go('/', 'contact', lang)}>{c.article.book}</button>
          </div>
        </aside>
      </div>

      <div className="container art-foot">
        <div className="art-tags">
          {body.tags.map(t => <span key={t}>#{t}</span>)}
        </div>
        <div className="art-share">
          <span>{c.article.share}</span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={copyLink}>
            <Icon name="copy" size={15} /> {c.article.copy}
          </button>
          <a className="btn btn--ghost btn--sm" href={tgShare} target="_blank" rel="noreferrer">
            <Icon name="send" size={15} /> Telegram
          </a>
        </div>

        <div className="art-author-card">
          <span className="ava ava-lg"><Logo size="md" /></span>
          <div>
            <b>{c.about.name}</b>
            <p>{c.article.authorBio}</p>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => go('/', 'about', lang)}>{c.article.aboutCoach}</button>
        </div>

        <nav className="art-prevnext" aria-label={c.article.other}>
          {newer ? (
            <a href={artHref(newer.slug)} className="pn-card">
              <span><Icon name="chevronLeft" size={14} /> {c.article.newer}</span><b>{newer[lang].title}</b>
            </a>
          ) : <span className="pn-card pn-empty" />}
          {older ? (
            <a href={artHref(older.slug)} className="pn-card pn-next">
              <span>{c.article.older} <Icon name="chevronRight" size={14} /></span><b>{older[lang].title}</b>
            </a>
          ) : <span className="pn-card pn-empty" />}
        </nav>

        <div className="art-related">
          <h3>{c.article.related}</h3>
          <div className="related-grid">
            {related.map(r => (
              <Reveal key={r.slug}><BlogCard a={r} num={ARTICLES.indexOf(r) + 1} /></Reveal>
            ))}
          </div>
        </div>

        <Reveal className="blog-cta">
          <div>
            <h3>{c.article.ctaTitle}</h3>
            <p>{c.article.ctaText}</p>
          </div>
          <button type="button" className="btn btn--primary" onClick={() => go('/', 'contact', lang)}>
            {c.article.ctaBtn} <Icon name="arrowRight" size={16} />
          </button>
        </Reveal>
      </div>
    </div>
  )
}

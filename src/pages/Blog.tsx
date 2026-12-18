import { useMemo, useState, type CSSProperties } from 'react'
import { go, link } from '../router'
import { plural } from '../hooks'
import { ARTICLES } from '../data/articles'
import { CATEGORIES, type CategoryId } from '../data/site'
import { useCopy, useLang } from '../i18n'
import { BlogCard, Icon, Reveal } from '../components/ui'

type Sort = 'new' | 'old' | 'short'
const CAT_IDS = Object.keys(CATEGORIES.ru) as CategoryId[]

export default function Blog({ query }: { query: URLSearchParams }) {
  const c = useCopy()
  const lang = useLang()
  const cats = useMemo(() => CATEGORIES[lang], [lang])
  const initialCat = query.get('cat')
  const [cat, setCat] = useState<CategoryId | 'all'>(
    initialCat && CAT_IDS.includes(initialCat as CategoryId) ? (initialCat as CategoryId) : 'all'
  )
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<Sort>('new')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = ARTICLES.filter(a => {
      if (cat !== 'all' && a.category !== cat) return false
      if (!q) return true
      const body = a[lang]
      const hay = `${body.title} ${body.excerpt} ${body.tags.join(' ')} ${cats[a.category].label}`.toLowerCase()
      return hay.includes(q)
    })
    list = [...list].sort((a, b) =>
      sort === 'short' ? a.minutes - b.minutes
        : sort === 'old' ? a.date.localeCompare(b.date)
          : b.date.localeCompare(a.date))
    return list
  }, [cat, search, sort, lang, cats])

  const featured = ARTICLES.find(a => a.featured)
  const showFeatured = cat === 'all' && !search.trim() && sort === 'new' && featured
  const gridList = showFeatured ? filtered.filter(a => a.slug !== featured!.slug) : filtered

  const pickCat = (next: CategoryId | 'all') => {
    setCat(next)
    window.history.replaceState(null, '', next === 'all' ? link('/blog', lang) : `${link('/blog', lang)}?cat=${next}`)
  }
  const reset = () => { pickCat('all'); setSearch(''); setSort('new') }
  const countFor = (id: CategoryId | 'all') => id === 'all' ? ARTICLES.length : ARTICLES.filter(a => a.category === id).length

  return (
    <div className="blog-page">
      <header className="container blog-head">
        <p className="eyebrow">{c.blog.eyebrow}</p>
        <h1 className="blog-title">{c.blog.titleA} <span className="grad-text">{c.blog.titleB}</span></h1>
        <p className="blog-sub">{c.blog.sub}</p>
        <p className="blog-updated"><span className="pulse-dot" /> {c.blog.updated}</p>
      </header>

      <div className="container blog-controls">
        <div className="blog-tools">
          <label className="blog-search">
            <Icon name="search" size={17} />
            <input type="text" value={search} placeholder={c.blog.searchPh}
              onChange={e => setSearch(e.target.value)} aria-label={c.blog.search} />
            {search && (
              <button type="button" aria-label={c.blog.clearSearch} onClick={() => setSearch('')}>
                <Icon name="close" size={15} />
              </button>
            )}
          </label>
          <label className="blog-sort">
            <span>{c.blog.sort}</span>
            <select value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label={c.blog.sort}>
              <option value="new">{c.blog.sortNew}</option>
              <option value="old">{c.blog.sortOld}</option>
              <option value="short">{c.blog.sortShort}</option>
            </select>
          </label>
        </div>
        <div className="blog-chips" role="group" aria-label={c.blog.categories}>
          <button type="button" className={`bchip ${cat === 'all' ? 'active' : ''}`}
            style={{ '--cc': '#EAF4FF' } as CSSProperties} onClick={() => pickCat('all')}>
            {c.blog.all} <b>{countFor('all')}</b>
          </button>
          {CAT_IDS.map(id => (
            <button key={id} type="button" className={`bchip ${cat === id ? 'active' : ''}`}
              style={{ '--cc': cats[id].color } as CSSProperties} onClick={() => pickCat(id)}>
              {cats[id].label} <b>{countFor(id)}</b>
            </button>
          ))}
        </div>
        <p className="blog-count">
          {filtered.length} {plural(filtered.length, c.blog.countOne, c.blog.countFew, c.blog.countMany)}
          {search.trim() && <> {c.blog.forQuery} «{search.trim()}»</>}
        </p>
      </div>

      <div className="container">
        {filtered.length === 0 ? (
          <div className="blog-empty">
            <Icon name="snow" size={44} />
            <h3>{c.blog.emptyTitle}</h3>
            <p>{c.blog.emptyText}</p>
            <button type="button" className="btn btn--ghost" onClick={reset}>{c.blog.reset}</button>
          </div>
        ) : (
          <>
            {showFeatured && (
              <Reveal className="blog-featured">
                <BlogCard a={featured!} num={ARTICLES.indexOf(featured!) + 1} featured />
              </Reveal>
            )}
            <div className="blog-grid">
              {gridList.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 80}>
                  <BlogCard a={a} num={ARTICLES.indexOf(a) + 1} />
                </Reveal>
              ))}
            </div>
          </>
        )}
        <Reveal className="blog-cta">
          <div>
            <h3>{c.blog.ctaTitle}</h3>
            <p>{c.blog.ctaText}</p>
          </div>
          <button type="button" className="btn btn--primary" onClick={() => go('/', 'contact', lang)}>
            {c.blog.ctaBtn} <Icon name="arrowRight" size={16} />
          </button>
        </Reveal>
      </div>
    </div>
  )
}

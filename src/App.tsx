import { useEffect, useRef } from 'react'
import { consumeAnchor, scrollToId, type Route } from './router'
import { useRoute } from './hooks'
import { getArticle } from './data/articles'
import { SITE } from './data/site'
import { LangProvider } from './i18n'
import { ToastProvider } from './components/ui'
import { BackToTop, Cursor, Footer, Intro, Navbar } from './components/Chrome'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Article from './pages/Article'
import NotFound from './pages/NotFound'

function pageTitle(route: Route): string {
  const c = SITE[route.lang]
  if (route.path === '/') return c.meta.title
  if (route.path === '/blog') return `${c.blog.titleA} ${c.blog.titleB} — ${c.about.name}`
  if (route.path.startsWith('/blog/')) {
    const a = getArticle(decodeURIComponent(route.path.slice(6)))
    return a ? `${a[route.lang].title} — Sport Science` : c.article.notFound
  }
  return c.notFound.title
}

function Shell() {
  const route = useRoute()
  const c = SITE[route.lang]
  const prev = useRef<{ path: string; lang: string } | null>(null)

  useEffect(() => {
    document.documentElement.lang = route.lang
    document.title = pageTitle(route)
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', c.meta.description)
    const og = document.querySelector('meta[property="og:title"]')
    if (og) og.setAttribute('content', c.meta.ogTitle)
    const ogd = document.querySelector('meta[property="og:description"]')
    if (ogd) ogd.setAttribute('content', c.meta.ogDescription)
  }, [route.full, route.lang, c])

  useEffect(() => {
    const anchor = consumeAnchor()
    const last = prev.current
    prev.current = { path: route.path, lang: route.lang }
    let t = 0
    if (anchor && route.path === '/') {
      t = window.setTimeout(() => scrollToId(anchor), 90)
    } else if (last && last.path === route.path && last.lang !== route.lang) {
      // переключение языка на той же странице — сохраняем позицию чтения
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }
    return () => window.clearTimeout(t)
  }, [route.full, route.path, route.lang])

  useEffect(() => {
    document.documentElement.style.setProperty('--boot', '1.15s')
    const t = window.setTimeout(() => document.documentElement.style.setProperty('--boot', '0s'), 2600)
    return () => window.clearTimeout(t)
  }, [])

  let page: React.ReactNode
  if (route.path === '/') page = <Home />
  else if (route.path === '/blog') page = <Blog key={route.full} query={route.query} />
  else if (route.path.startsWith('/blog/')) {
    const slug = decodeURIComponent(route.path.slice(6))
    page = <Article key={slug + route.lang} slug={slug} />
  } else page = <NotFound />

  return (
    <LangProvider lang={route.lang}>
      <button type="button" className="skip-link"
        onClick={() => { const m = document.getElementById('main'); m?.focus(); m?.scrollIntoView() }}>
        {c.ui.toContent}
      </button>
      <Intro />
      <Cursor />
      <Navbar route={route} />
      <main id="main" tabIndex={-1}>{page}</main>
      <Footer />
      <BackToTop />
    </LangProvider>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  )
}

import type { Lang } from './lang'

export type Route = { path: string; query: URLSearchParams; full: string; lang: Lang }

/** Хэш-маршруты: #/ , #/blog , #/blog/slug , а английская версия живёт под #/en/... */
export function parseRoute(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [p, q = ''] = raw.split('?')
  let path = (p.startsWith('/') ? p : '/' + p).replace(/\/+$/, '') || '/'
  let lang: Lang = 'ru'
  if (path === '/en' || path.startsWith('/en/')) {
    lang = 'en'
    path = path.slice(3) || '/'
  }
  return { path, query: new URLSearchParams(q), full: raw, lang }
}

/** Собрать ссылку на внутренний путь с учётом языка. */
export function link(path: string, lang: Lang): string {
  const p = path === '/' ? '' : path
  return lang === 'en' ? `#/en${p}` : `#${p || '/'}`
}

let pendingAnchor: string | null = null

export function consumeAnchor(): string | null {
  const a = pendingAnchor
  pendingAnchor = null
  return a
}

export function prefersReduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
}

export function go(path: string, anchor?: string, lang?: Lang): void {
  const current = parseRoute()
  const targetLang = lang ?? current.lang
  const target = link(path, targetLang)
  const same = current.path === path && current.lang === targetLang
  if (same) {
    if (anchor) scrollToId(anchor)
    else window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
    return
  }
  pendingAnchor = anchor ?? null
  window.location.hash = target
}

/** Переключить язык, оставаясь на той же странице. */
export function switchLang(lang: Lang): void {
  go(parseRoute().path, undefined, lang)
}

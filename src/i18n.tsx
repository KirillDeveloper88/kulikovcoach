import { createContext, useContext, type ReactNode } from 'react'
import type { Lang } from './lang'
import { SITE, type SiteCopy } from './data/site'

const LangContext = createContext<Lang>('ru')

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export const useLang = (): Lang => useContext(LangContext)

/** Локализованный контент сайта для текущего языка. */
export const useCopy = (): SiteCopy => SITE[useLang()]

/** Подставляет акцентные фрагменты из текста вида «... {{акцент}} ...». */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\{\{[^}]*\}\})/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('{{') && part.endsWith('}}')
          ? <span key={i} className="grad-text">{part.slice(2, -2)}</span>
          : <span key={i}>{part}</span>
      )}
    </>
  )
}

import { link } from '../router'
import { useCopy, useLang } from '../i18n'
import { Icon } from '../components/ui'

export default function NotFound() {
  const c = useCopy()
  const lang = useLang()
  return (
    <div className="notfound">
      <span className="nf-ghost" aria-hidden="true">404</span>
      <h1>{c.notFound.title}</h1>
      <p>{c.notFound.text}</p>
      <div className="nf-actions">
        <a className="btn btn--primary" href={link('/', lang)}>{c.notFound.home} <Icon name="arrowRight" size={16} /></a>
        <a className="btn btn--ghost" href={link('/blog', lang)}>{c.notFound.blog}</a>
      </div>
    </div>
  )
}

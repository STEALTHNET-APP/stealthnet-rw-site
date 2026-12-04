import Link from 'next/link'
import Brand from './Brand'
import { guide, repository } from '../data/project'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <Brand />
        <nav aria-label="Ссылки проекта">
          <Link href="/releases/">Релизы</Link>
          <a href={guide}>Документация</a>
          <a href="https://t.me/stealthnet_admin_panel">Telegram</a>
          <a href={repository}>GitHub</a>
        </nav>
        <a className="license" href={repository + '/blob/main/LICENSE'}>
          AGPL-3.0
        </a>
      </div>
    </footer>
  )
}

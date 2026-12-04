import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import ReleaseHistory from '../../components/ReleaseHistory'
import { repository } from '../../data/project'
import './releases.css'

export const metadata = {
  title: 'История релизов',
  description: 'Последние версии STEALTHNET RW SYSTEM, даты выхода и заметки к обновлениям.',
}

export default function ReleasesPage() {
  return (
    <main className="container releases-page">
      <nav className="releases-breadcrumb" aria-label="Хлебные крошки">
        <Link href="/">Обзор</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Релизы</span>
      </nav>
      <header className="releases-heading">
        <div>
          <h1>История релизов</h1>
          <p>Последние обновления STEALTHNET RW SYSTEM.</p>
        </div>
        <a className="releases-github" href={repository + '/releases'}>
          Все релизы на GitHub
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </header>
      <ReleaseHistory />
    </main>
  )
}

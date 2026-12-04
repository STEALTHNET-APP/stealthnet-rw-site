import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Plus } from 'lucide-react'
import TopicRow from '../../../components/forum/TopicRow'
import { findSection, sectionTopics, sections } from '../../../data/forum'
import '../forum.css'

export const dynamicParams = false

export function generateStaticParams() {
  const params = sections.map((section) => ({ section: section.slug }))
  return params.length ? params : [{ section: 'none' }]
}

function loadSection(slug) {
  const section = findSection(slug)
  if (!section) notFound()
  return section
}

export async function generateMetadata({ params }) {
  const { section: slug } = await params
  const section = loadSection(slug)
  return { title: `${section.name} — форум`, description: section.description }
}

export default async function SectionPage({ params }) {
  const { section: slug } = await params
  const section = loadSection(slug)
  const list = sectionTopics(section)

  return (
    <main className="container forum-page">
      <nav className="forum-breadcrumb" aria-label="Хлебные крошки">
        <Link href="/" prefetch={false}>
          Обзор
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/forum/" prefetch={false}>
          Форум
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{section.name}</span>
      </nav>
      <header className="forum-heading">
        <div>
          <h1>{section.name}</h1>
          {section.description && <p>{section.description}</p>}
        </div>
        {section.newTopicUrl ? (
          <a className="button primary" href={section.newTopicUrl}>
            <Plus size={17} aria-hidden="true" />
            Новая тема
          </a>
        ) : (
          <p className="forum-team-note">Темы в разделе создаёт команда.</p>
        )}
      </header>
      {list.length > 0 ? (
        <ol className="forum-topics">
          {list.map((topic) => (
            <TopicRow topic={topic} key={topic.number} />
          ))}
        </ol>
      ) : (
        <p className="forum-empty">В разделе пока нет тем.</p>
      )}
    </main>
  )
}

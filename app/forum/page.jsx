import Link from 'next/link'
import { ArrowUpRight, Plus } from 'lucide-react'
import ForumTime from '../../components/forum/ForumTime'
import TopicRow from '../../components/forum/TopicRow'
import {
  discussionsUrl,
  freshTopics,
  newTopicUrl,
  sectionSummary,
  sections,
} from '../../data/forum'
import './forum.css'

export const metadata = {
  title: 'Форум',
  description:
    'Форум STEALTHNET: установка и обновление панели, Remnawave и ноды, платёжки, бот и мини-приложение.',
}

function topicsLabel(count) {
  if (count % 10 === 1 && count % 100 !== 11) return 'тема'
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return 'темы'
  return 'тем'
}

export default function ForumPage() {
  const fresh = freshTopics(8)
  return (
    <main className="container forum-page">
      <nav className="forum-breadcrumb" aria-label="Хлебные крошки">
        <Link href="/" prefetch={false}>
          Обзор
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Форум</span>
      </nav>
      <header className="forum-heading">
        <div>
          <h1>Форум</h1>
          <p>
            Установка и настройка STEALTHNET, ноды, платёжки и хостинги. Темы хранятся в GitHub
            Discussions проекта и появляются здесь в течение 15 минут.
          </p>
        </div>
        <div className="forum-actions">
          <a className="button primary" href={newTopicUrl}>
            <Plus size={17} aria-hidden="true" />
            Новая тема
          </a>
          <a className="forum-github" href={discussionsUrl}>
            Все обсуждения на GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>
      <section className="forum-block" aria-labelledby="sections-title">
        <h2 id="sections-title">Разделы</h2>
        <ol className="forum-sections">
          {sections.map((section) => {
            const { count, latest } = sectionSummary(section)
            return (
              <li className="forum-section" key={section.id}>
                <div className="forum-section-copy">
                  <h3>
                    <Link href={`/forum/${section.slug}/`} prefetch={false}>
                      {section.name}
                    </Link>
                  </h3>
                  {section.description && <p>{section.description}</p>}
                </div>
                <p className="forum-section-count">
                  {count} {topicsLabel(count)}
                </p>
                <div className="forum-section-latest">
                  {latest ? (
                    <>
                      <Link href={`/forum/t/${latest.number}/`} prefetch={false}>
                        {latest.title}
                      </Link>
                      <ForumTime iso={latest.activityAt} />
                    </>
                  ) : (
                    <span>Тем пока нет</span>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </section>
      <section className="forum-block" aria-labelledby="fresh-title">
        <h2 id="fresh-title">Свежие темы</h2>
        {fresh.length > 0 ? (
          <ol className="forum-topics">
            {fresh.map((topic) => (
              <TopicRow topic={topic} showSection key={topic.number} />
            ))}
          </ol>
        ) : (
          <p className="forum-empty">Тем пока нет.</p>
        )}
      </section>
    </main>
  )
}

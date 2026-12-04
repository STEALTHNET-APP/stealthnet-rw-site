import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, CheckCircle2, Lock } from 'lucide-react'
import ForumPost from '../../../../components/forum/ForumPost'
import ForumTime from '../../../../components/forum/ForumTime'
import TopicReplies from '../../../../components/forum/TopicReplies'
import { AuthorName, Avatar } from '../../../../components/forum/ForumPeople'
import { answersLabel } from '../../../../components/forum/TopicRow'
import { cleanHtml, findTopic, giscusSettings, plainText, topics } from '../../../../data/forum'
import '../../forum.css'

export const dynamicParams = false

export function generateStaticParams() {
  const params = topics.map((topic) => ({ number: String(topic.number) }))
  return params.length ? params : [{ number: '0' }]
}

function loadTopic(number) {
  const topic = findTopic(number)
  if (!topic) notFound()
  return topic
}

export async function generateMetadata({ params }) {
  const { number } = await params
  const topic = loadTopic(number)
  return { title: topic.title, description: plainText(topic.html, 160) }
}

export default async function TopicPage({ params }) {
  const { number } = await params
  const topic = loadTopic(number)
  const answer = topic.comments.find((comment) => comment.answer)
  const shown = topic.comments.length + topic.comments.reduce((sum, c) => sum + c.replies.length, 0)

  return (
    <main className="container forum-page forum-thread">
      <nav className="forum-breadcrumb" aria-label="Хлебные крошки">
        <Link href="/" prefetch={false}>
          Обзор
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/forum/" prefetch={false}>
          Форум
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/forum/${topic.section.slug}/`} prefetch={false}>
          {topic.section.name}
        </Link>
      </nav>
      <header className="forum-thread-head">
        <h1>{topic.title}</h1>
        <div className="forum-thread-info">
          <span className="forum-thread-author">
            <Avatar author={topic.author} size={28} />
            <AuthorName author={topic.author} />
          </span>
          <ForumTime iso={topic.createdAt} />
          {answer && (
            <a className="forum-answered" href={'#reply-' + answer.id}>
              <CheckCircle2 size={15} aria-hidden="true" />
              Есть ответ
            </a>
          )}
          {topic.locked && (
            <span className="forum-locked">
              <Lock size={14} aria-hidden="true" />
              Закрыта
            </span>
          )}
          <a className="forum-github" href={topic.url}>
            Обсуждение на GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>
      <div
        className="forum-prose forum-thread-body"
        dangerouslySetInnerHTML={{ __html: cleanHtml(topic.html) }}
      />
      <TopicReplies {...giscusSettings} number={topic.number} locked={topic.locked}>
        <section className="forum-replies" aria-labelledby="replies-title">
          <h2 id="replies-title">
            {topic.answers
              ? `${topic.answers} ${answersLabel(topic.answers)}`
              : 'Ответов пока нет'}
          </h2>
          {topic.comments.length > 0 && (
            <ol className="forum-reply-list">
              {topic.comments.map((comment) => (
                <li key={comment.id}>
                  <ForumPost post={comment} answer={comment.answer} />
                  {comment.replies.length > 0 && (
                    <ol className="forum-nested">
                      {comment.replies.map((reply) => (
                        <li key={reply.id}>
                          <ForumPost post={reply} />
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          )}
          {topic.answers > shown && (
            <a className="forum-more" href={topic.url}>
              Остальные ответы — в обсуждении на GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </section>
      </TopicReplies>
    </main>
  )
}

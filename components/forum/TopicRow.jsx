import Link from 'next/link'
import { CheckCircle2, MessageSquare, Pin } from 'lucide-react'
import ForumTime from './ForumTime'
import { AuthorName } from './ForumPeople'

export function answersLabel(count) {
  if (count % 10 === 1 && count % 100 !== 11) return 'ответ'
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return 'ответа'
  return 'ответов'
}

export default function TopicRow({ topic, showSection = false }) {
  return (
    <li className="forum-topic">
      <div className="forum-topic-main">
        <h3>
          {topic.pinned && (
            <>
              <Pin size={15} aria-hidden="true" />
              <span className="visually-hidden">Закреплено: </span>
            </>
          )}
          <Link href={`/forum/t/${topic.number}/`} prefetch={false}>
            {topic.title}
          </Link>
        </h3>
        <p className="forum-topic-meta">
          {showSection && (
            <Link href={`/forum/${topic.section.slug}/`} prefetch={false}>
              {topic.section.name}
            </Link>
          )}
          <AuthorName author={topic.author} />
          {topic.answered && (
            <span className="forum-answered">
              <CheckCircle2 size={14} aria-hidden="true" />
              Есть ответ
            </span>
          )}
        </p>
      </div>
      <p className="forum-topic-count">
        <MessageSquare size={15} aria-hidden="true" />
        {topic.answers}
        <span className="visually-hidden"> {answersLabel(topic.answers)}</span>
      </p>
      <p className="forum-topic-time">
        <ForumTime iso={topic.activityAt} />
      </p>
    </li>
  )
}

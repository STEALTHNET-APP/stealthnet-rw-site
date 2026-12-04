import { CheckCircle2 } from 'lucide-react'
import ForumTime from './ForumTime'
import { AuthorName, Avatar } from './ForumPeople'
import { cleanHtml } from '../../data/forum'

export default function ForumPost({ post, answer = false }) {
  return (
    <article className="forum-post" id={'reply-' + post.id} data-answer={answer || undefined}>
      <header className="forum-post-head">
        <Avatar author={post.author} />
        <AuthorName author={post.author} />
        {post.url ? (
          <a className="forum-post-time" href={post.url}>
            <ForumTime iso={post.createdAt} />
          </a>
        ) : (
          <span className="forum-post-time">
            <ForumTime iso={post.createdAt} />
          </span>
        )}
        {answer && (
          <span className="forum-best">
            <CheckCircle2 size={15} aria-hidden="true" />
            Лучший ответ
          </span>
        )}
      </header>
      {post.hidden ? (
        <p className="forum-post-note">Ответ скрыт модераторами.</p>
      ) : post.deleted ? (
        <p className="forum-post-note">Ответ удалён.</p>
      ) : (
        <div className="forum-prose" dangerouslySetInnerHTML={{ __html: cleanHtml(post.html) }} />
      )}
    </article>
  )
}

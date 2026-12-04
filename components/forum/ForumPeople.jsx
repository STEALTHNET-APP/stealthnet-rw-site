export function Avatar({ author, size = 32 }) {
  if (author?.avatar) {
    return (
      <img
        className="forum-avatar"
        src={author.avatar}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
      />
    )
  }
  return (
    <span className="forum-avatar forum-avatar-letter" style={{ '--size': size + 'px' }} aria-hidden="true">
      {author ? author.login.slice(0, 1).toUpperCase() : '?'}
    </span>
  )
}

export function AuthorName({ author }) {
  if (!author) return <span className="forum-author">Удалённый аккаунт</span>
  return (
    <span className="forum-author">
      {author.url ? <a href={author.url}>{author.login}</a> : author.login}
      {author.team && <span className="forum-team">Команда</span>}
    </span>
  )
}

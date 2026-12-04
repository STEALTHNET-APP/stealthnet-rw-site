import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="container not-found">
      <span className="error-code">404</span>
      <h1>Страница не найдена</h1>
      <p>В каталоге можно найти модуль по названию или назначению.</p>
      <Link className="button primary" href="/modules/" prefetch={false}>
        Открыть каталог
      </Link>
    </main>
  )
}

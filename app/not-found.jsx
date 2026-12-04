import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="container not-found">
      <span className="error-code">404</span>
      <h1>Страница не найдена</h1>
      <p>Адрес мог измениться. Начните с главной страницы.</p>
      <Link className="button primary" href="/" prefetch={false}>
        На главную
      </Link>
    </main>
  )
}

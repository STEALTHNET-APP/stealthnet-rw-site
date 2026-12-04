import Link from 'next/link'
import ModuleCard from '../../components/ModuleCard'
import { modules } from '../../data/modules'

export const metadata = {
  title: 'Модули',
  description: 'Модули STEALTHNET: автоустановка нод Remnawave и бот поддержки в Telegram.',
}

export default function ModulesPage() {
  return (
    <main className="container modules-page">
      <nav className="module-breadcrumb" aria-label="Хлебные крошки">
        <Link href="/" prefetch={false}>
          Обзор
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Модули</span>
      </nav>
      <header className="catalog-heading">
        <h1>Модули</h1>
        <p>
          Модуль ставится архивом в админке: «Модули» → «Установить модуль». Панель проверит
          подпись STEALTHNET, покажет, что получит модуль, и запустит его в отдельном контейнере
          на своём сервере.
        </p>
      </header>
      <section className="module-index" aria-label="Модули">
        {modules.map((item) => (
          <ModuleCard item={item} key={item.slug} />
        ))}
      </section>
    </main>
  )
}

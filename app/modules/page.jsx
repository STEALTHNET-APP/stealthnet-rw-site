import Link from 'next/link'
import CatalogBrowser from '../../components/CatalogBrowser'
import { modules } from '../../data/modules'

export const metadata = {
  title: 'Каталог модулей',
  description:
    'Внешние и встроенные модули STEALTHNET для продаж, общения с клиентами и управления VPN-сервисом.',
}

const groupOrder = ['Продажи', 'Маркетинг', 'Поддержка и связь', 'Защита', 'Учёт', 'Сайт и вход']

function groupRank(name) {
  const index = groupOrder.indexOf(name)
  return index === -1 ? groupOrder.length : index
}

const categories = [...new Set(modules.map((entry) => entry.category).filter(Boolean))].sort(
  (a, b) => groupRank(a) - groupRank(b) || a.localeCompare(b, 'ru'),
)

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
        <h1>Каталог модулей</h1>
        <p>Скачайте внешние модули или узнайте, как включить встроенные возможности панели.</p>
      </header>
      <CatalogBrowser items={modules} categories={categories} />
    </main>
  )
}

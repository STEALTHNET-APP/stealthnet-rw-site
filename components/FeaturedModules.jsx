import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ModuleCard from './ModuleCard'

export default function FeaturedModules({ items }) {
  return (
    <section className="container sh-modules" aria-labelledby="featured-modules">
      <div className="sh-section-head">
        <div>
          <h2 id="featured-modules">Каталог модулей</h2>
          <p>Расширения для подписок, продаж и работы с клиентами.</p>
        </div>
        <Link className="sh-catalog-link" href="/modules/" prefetch={false}>
          Все модули ({items.length}) <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div>
        {items.slice(0, 3).map((item) => (
          <ModuleCard item={item} key={item.slug} />
        ))}
      </div>
    </section>
  )
}

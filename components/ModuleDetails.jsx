import Link from 'next/link'
import { BookOpen, Download, ListOrdered } from 'lucide-react'
import { repository } from '../data/project'
import { fileSize } from '../data/file-size'
import './modules.css'

const guide = repository + '/blob/main/docs/guide/modules.md#модуль-из-архива'

export default function ModuleDetails({ item }) {
  return (
    <main className="container module-detail">
      <nav className="module-breadcrumb" aria-label="Хлебные крошки">
        <Link href="/" prefetch={false}>
          Обзор
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/modules/" prefetch={false}>
          Модули
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{item.title}</span>
      </nav>
      <header className="detail-intro">
        <div>
          <h1>{item.title}</h1>
          <p className="module-detail-lead">{item.lead}</p>
          <div className="detail-actions">
            <a href={item.downloadUrl}>
              <Download size={17} aria-hidden="true" />
              Скачать ZIP
            </a>
            <a href="#setup">
              <ListOrdered size={17} aria-hidden="true" />
              Установка
            </a>
          </div>
        </div>
        <aside className="detail-spec" aria-label="Сведения о модуле">
          <h2>О модуле</h2>
          <dl>
            <div>
              <dt>Версия</dt>
              <dd>{item.version}</dd>
            </div>
            <div>
              <dt>Файл</dt>
              <dd>{item.filename}</dd>
            </div>
            <div>
              <dt>Размер</dt>
              <dd>{fileSize(item.size)}</dd>
            </div>
            <div>
              <dt>Страница в админке</dt>
              <dd>{item.page}</dd>
            </div>
            <div>
              <dt>Право администратора</dt>
              <dd>{item.access}</dd>
            </div>
          </dl>
        </aside>
      </header>
      <div className="detail-body">
        <section>
          <h2>Что умеет</h2>
          <ul className="detail-points">
            {item.features.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Что нужно</h2>
          <ul className="detail-points">
            {item.requirements.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>
        <section id="setup">
          <h2>Установка</h2>
          <ol className="detail-steps">
            {item.setup.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Что получит модуль</h2>
          <ul className="detail-points">
            {item.grants.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <p>
            Модуль работает в своём контейнере: корень только для чтения, нет доступа к базе
            панели, файлам сервера и Docker, наружу он портов не открывает.
          </p>
        </section>
        <section>
          <h2>Обновление</h2>
          <p>
            Новая версия ставится в карточке модуля кнопкой «Обновить из архива» и запускается с
            теми же данными. Если она не ответит, вернётся прежняя. Данные модулей в резервные
            копии панели не входят.
          </p>
        </section>
        <a href={guide} className="detail-guide">
          <BookOpen size={16} aria-hidden="true" />
          Модули из архива в руководстве STEALTHNET
        </a>
      </div>
    </main>
  )
}

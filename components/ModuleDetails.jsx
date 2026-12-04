import Link from 'next/link'
import { BookOpen, Download, FileJson, SlidersHorizontal } from 'lucide-react'
import { repository } from '../data/project'
import helloManifest from '../public/downloads/hello-module.json'
import './modules.css'

const builtInGuide = repository + '/blob/main/docs/guide/modules.md'
const externalGuide = repository + '/blob/main/docs/MODULES.md'
const helloGuide =
  repository + '/tree/e40dced98d331f448a953030d0cfaf641f6b8f53/examples/module-hello'

function fileSize(bytes) {
  const format = new Intl.NumberFormat('ru', { maximumFractionDigits: 1 })
  if (bytes < 1024) return format.format(bytes) + ' Б'
  if (bytes < 1024 * 1024) return format.format(bytes / 1024) + ' КиБ'
  return format.format(bytes / (1024 * 1024)) + ' МиБ'
}

export default function ModuleDetails({ item }) {
  const builtin = item.kind === 'builtin'
  const sample = item.sourceExample
  const version = sample ? helloManifest.version : item.version
  const guide = sample ? helloGuide : builtin ? builtInGuide : externalGuide
  const guideLabel = sample
    ? 'Пример в репозитории STEALTHNET на GitHub'
    : builtin
      ? 'Руководство по модулям'
      : 'Руководство по внешним модулям'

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
          <p className="module-detail-lead">{item.description}</p>
          <div className="detail-actions">
            {item.downloadUrl ? (
              <a href={item.downloadUrl} download={item.filename || true}>
                <Download size={17} aria-hidden="true" />
                {sample ? 'Скачать исходники ZIP' : 'Скачать модуль'}
              </a>
            ) : (
              <a href="#setup">
                <SlidersHorizontal size={17} aria-hidden="true" />
                Как включить
              </a>
            )}
            {sample && (
              <a href="/downloads/hello-module.json" download="module.json">
                <FileJson size={17} aria-hidden="true" />
                Скачать JSON
              </a>
            )}
          </div>
        </div>
        <aside className="detail-spec" aria-label="Сведения о модуле">
          <h2>О модуле</h2>
          <dl>
            <div>
              <dt>Тип</dt>
              <dd>{sample ? 'Внешний пример' : builtin ? 'Встроенный' : 'Внешний'}</dd>
            </div>
            {item.category && (
              <div>
                <dt>Категория</dt>
                <dd>{item.category}</dd>
              </div>
            )}
            {version && (
              <div>
                <dt>Версия</dt>
                <dd>{version}</dd>
              </div>
            )}
            {sample && (
              <div>
                <dt>Среда</dt>
                <dd>Python 3.9+</dd>
              </div>
            )}
            {builtin && (
              <div>
                <dt>В админке</dt>
                <dd>{item.title}</dd>
              </div>
            )}
            {!sample && item.filename && (
              <div>
                <dt>Файл</dt>
                <dd>{item.filename}</dd>
              </div>
            )}
            {Number.isFinite(item.size) && (
              <div>
                <dt>Размер</dt>
                <dd>{fileSize(item.size)}</dd>
              </div>
            )}
          </dl>
        </aside>
      </header>
      <div className="detail-body">
        {sample && (
          <section id="setup">
            <h2>Установка модуля</h2>
            <ol className="detail-steps">
              <li>
                Распакуйте исходники. В <code>module.json</code> замените адрес{' '}
                <code>http://127.0.0.1:8090</code> на HTTPS-адрес, по которому панель достучится
                до <code>hello.py</code>.
              </li>
              <li>
                В админке откройте «Модули → Установить модуль» и загрузите изменённый{' '}
                <code>module.json</code>, а не ZIP. Проверьте события и права и подтвердите
                установку.
              </li>
              <li>
                Сохраните ключ API и секрет подписи: панель покажет их один раз. Запустите{' '}
                <code>hello.py</code> с переменными <code>SN_PANEL_URL</code>,{' '}
                <code>SN_API_KEY</code> и <code>SN_SIGNING_SECRET</code>, затем нажмите
                «Проверить связь» в карточке модуля.
              </li>
            </ol>
          </section>
        )}
        {builtin && (
          <section id="setup">
            <h2>Включение в панели</h2>
            <ol className="detail-steps">
              <li>Откройте раздел «Модули» в админке STEALTHNET.</li>
              <li>
                Найдите «{item.title}» и включите модуль, если он ещё выключен. Изменение
                действует сразу.
              </li>
            </ol>
            <p>{item.detail}</p>
          </section>
        )}
        <a href={guide} className="detail-guide">
          <BookOpen size={16} aria-hidden="true" />
          {guideLabel}
        </a>
      </div>
    </main>
  )
}

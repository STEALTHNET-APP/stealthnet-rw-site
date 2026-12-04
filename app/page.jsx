import Link from 'next/link'
import { BookOpen, Boxes, ChevronDown, Terminal } from 'lucide-react'
import FeaturedModules from '../components/FeaturedModules'
import PanelDemo from '../components/PanelDemo'
import ScreenshotGallery from '../components/ScreenshotGallery'
import { ReleaseBadge } from '../components/CurrentRelease'
import { guide } from '../data/project'
import { modules } from '../data/modules'
import './home.css'

const questions = [
  {
    question: 'Что понадобится для установки?',
    answer:
      'Сервер на Linux с Git и Docker, основной домен сервиса, направленный на этот сервер, и свободные порты 80 и 443. Docker установщик поставит сам, если запустить его от root. И своя Remnawave с работающими нодами: STEALTHNET подключается к ней и выдаёт подписки после оплаты.',
  },
  {
    question: 'Где клиенты покупают и продлевают подписку?',
    answer:
      'В Telegram-боте, мини-приложении или кабинете на сайте. После оплаты STEALTHNET сам выдаёт или продлевает подписку в Remnawave и присылает клиенту ссылку для подключения.',
  },
  {
    question: 'Как добавить модуль?',
    answer:
      'Встроенные модули включаются в админке, в разделе «Модули». Внешний модуль ставится там же кнопкой «Установить модуль»: архив zip панель запустит сама, а файл описания JSON подключит модуль, который работает отдельно. Что скачать и где включить — в карточке модуля в каталоге.',
  },
]

const contours = Array.from({ length: 22 }, (_, index) => {
  const x = index * 3.9
  const y = index * 4.4

  return [
    `M -68 ${48 + y}`,
    `C ${48 + x} ${45 + y}, ${72 + x} ${175 + y * 0.13}, ${135 + x} ${224 + y * 0.32}`,
    `S ${235 + x * 0.8} ${300 + y * 1.15}, ${159 + x * 0.63} ${359 + y * 0.72}`,
    `S ${-9 + x * 0.2} ${378 + y}, -61 ${522 + y}`,
  ].join(' ')
})

function EdgeWaves() {
  return (
    <div className="sh-waves" aria-hidden="true">
      {['west', 'east'].map((side) => (
        <svg
          key={side}
          className={'sh-wave sh-wave-' + side}
          viewBox="0 0 340 650"
          preserveAspectRatio="none"
          fill="none"
        >
          {contours.map((line) => (
            <path key={line} d={line} vectorEffect="non-scaling-stroke" />
          ))}
          <path
            className="sh-wave-pulse"
            d={contours[12]}
            pathLength="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <main>
      <section className="sh-hero" aria-labelledby="product-name">
        <EdgeWaves />
        <div className="sh-intro">
          <ReleaseBadge />
          <h1 id="product-name">
            Панель подписок
            <span>для Remnawave</span>
          </h1>
          <p>
            Принимайте платежи и выдавайте доступ к VPN в Telegram и личном кабинете. Панель
            работает на вашем сервере.
          </p>
          <div className="sh-actions">
            <Link className="button primary" href="/install/">
              <Terminal size={17} aria-hidden="true" />
              Установить панель
            </Link>
            <Link className="button secondary" href="/modules/" prefetch={false}>
              <Boxes size={16} aria-hidden="true" />
              Каталог модулей
            </Link>
          </div>
        </div>
        <div className="sh-showcase">
          <PanelDemo />
        </div>
      </section>
      <ScreenshotGallery />
      <FeaturedModules items={modules} />
      <section className="sh-faq" aria-labelledby="before-install">
        <div className="container sh-faq-layout">
          <div className="sh-faq-intro">
            <h2 id="before-install">Перед установкой</h2>
            <a className="doc-inline" href={guide}>
              <BookOpen size={16} aria-hidden="true" />
              Руководство оператора
            </a>
          </div>
          <div className="sh-questions">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={17} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

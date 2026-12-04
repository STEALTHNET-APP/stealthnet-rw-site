'use client'

import { useRef, useState } from 'react'
import {
  Activity,
  Download,
  Expand,
  Monitor,
  Percent,
  Smartphone,
  X,
} from 'lucide-react'
import './screenshot-gallery.css'

const screens = [
  {
    key: 'miniapp',
    title: 'Конструктор мини-приложения',
    Icon: Smartphone,
    width: 770,
    height: 575,
    description:
      'Настройте блоки главной и сразу посмотрите, как их увидит клиент с активной подпиской.',
    alt: 'Блоки главной мини-приложения слева, справа превью клиента с активной подпиской и балансом $5.00.',
  },
  {
    key: 'storefront',
    title: 'Лендинг',
    Icon: Monitor,
    width: 860,
    height: 538,
    description:
      'Страница сервиса на домене панели: клиент выбирает, где оформить подписку — в браузере или в Telegram.',
    alt: 'Светлый лендинг «Подключение за минуту» с примерами личного кабинета и мини-приложения.',
  },
  {
    key: 'promotion',
    title: 'Акции на тарифы',
    Icon: Percent,
    width: 520,
    height: 514,
    description:
      'Скидка на все сроки выбранных тарифов начинается и заканчивается сама. В примере одна акция уже идёт, вторая ждёт начала.',
    alt: 'Окно «Акции»: идущая скидка 15 % и запланированная 25 %, у каждой тарифы, сроки и переключатель.',
  },
  {
    key: 'dashboard',
    title: 'События и ноды',
    Icon: Activity,
    width: 860,
    height: 413,
    description:
      'Оплаты, обращения и недоступные ноды на главной оператора, рядом — что нужно сделать.',
    alt: 'Лента событий оператора, список дел и таблица нод с флагами стран, числом подключений и статусами.',
  },
]

export default function ScreenshotGallery() {
  const [selected, setSelected] = useState(screens[0])
  const viewer = useRef(null)
  const src = '/screens/' + selected.key + '.webp'

  return (
    <section className="screen-gallery" id="screens" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery-head">
          <h2 id="gallery-title">Экраны панели</h2>
        </div>
        <div className="gallery-layout">
          <div className="gallery-options" role="group" aria-label="Выберите экран панели">
            {screens.map((screen) => (
              <button
                type="button"
                key={screen.key}
                aria-pressed={selected.key === screen.key}
                aria-controls="selected-screen"
                onClick={() => setSelected(screen)}
              >
                <screen.Icon size={18} aria-hidden="true" />
                <span>{screen.title}</span>
              </button>
            ))}
          </div>
          <figure className="gallery-figure" id="selected-screen">
            <button
              type="button"
              className="gallery-image"
              onClick={() => viewer.current.showModal()}
              aria-label={'Рассмотреть экран «' + selected.title + '»'}
            >
              <img
                key={selected.key}
                src={src}
                width={selected.width}
                height={selected.height}
                alt={selected.alt}
                loading="lazy"
                decoding="async"
              />
              <span>
                <Expand size={16} aria-hidden="true" />
              </span>
            </button>
            <figcaption>{selected.description}</figcaption>
          </figure>
        </div>
      </div>
      <dialog
        ref={viewer}
        className="screen-viewer"
        aria-label={selected.title}
        onClick={(event) => {
          if (event.target === viewer.current) viewer.current.close()
        }}
      >
        <div className="viewer-content">
          <div className="viewer-heading">
            <h3>{selected.title}</h3>
            <button
              type="button"
              aria-label="Закрыть просмотр"
              onClick={() => viewer.current.close()}
            >
              <X size={20} />
            </button>
          </div>
          <img src={src} alt={selected.alt} width={selected.width} height={selected.height} />
          <div className="viewer-foot">
            <p>{selected.description}</p>
            <a href={src} download>
              <Download size={15} aria-hidden="true" />
              Скачать кадр
            </a>
          </div>
        </div>
      </dialog>
    </section>
  )
}

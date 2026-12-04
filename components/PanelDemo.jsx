'use client'

import { useEffect, useState } from 'react'
import './panel-demo.css'

const PATHS = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  users:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  card: 'M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z M2 10h20',
  tag: 'M3 3h8l10 10-8 8L3 11z M7.5 7.5h.01',
  server:
    'M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z M6 6h.01 M6 18h.01',
  send: 'M22 2 11 13 M22 2l-7 20-4-9-9-4z',
  percent:
    'M19 5 5 19 M4 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0 M15 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
  share:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M19 8v6 M22 11h-6',
  blocks:
    'M14 3h7v7h-7z M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  receipt: 'M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z M9 7h6 M9 11h6 M9 15h4',
  sliders:
    'M21 4h-7 M10 4H3 M21 12h-9 M8 12H3 M21 20h-5 M12 20H3 M14 2v4 M8 10v4 M16 18v4',
  sun: 'M12 3v2 M12 19v2 M5.6 5.6l1.4 1.4 M17 17l1.4 1.4 M3 12h2 M19 12h2 M5.6 18.4 7 17 M17 7l1.4-1.4 M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  pin: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 3v18',
  search: 'M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M21 21l-4.3-4.3',
  plus: 'M12 5v14 M5 12h14',
  more: 'M4.9 12a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0 M10.9 12a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0 M16.9 12a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0',
}

function Icon({ name, size = 20, stroke = 1.8 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

const STRIPES = {
  NL: ['#AE1C28', '#FFFFFF', '#21468B'],
  DE: ['#000000', '#DD0000', '#FFCE00'],
  RU: ['#FFFFFF', '#0039A6', '#D52B1E'],
  PL: ['#FFFFFF', '#DC143C'],
}

const CROSSES = {
  FI: ['#FFFFFF', '#002F6C'],
  SE: ['#006AA7', '#FECC02'],
}

function Flag({ code }) {
  const stripes = STRIPES[code]
  const cross = CROSSES[code]
  return (
    <svg className="pd-flag" viewBox="0 0 18 12" width="18" height="12" aria-hidden="true">
      {stripes &&
        stripes.map((color, index) => (
          <rect
            key={color + index}
            y={(12 / stripes.length) * index}
            width="18"
            height={12 / stripes.length}
            fill={color}
          />
        ))}
      {cross && (
        <>
          <rect width="18" height="12" fill={cross[0]} />
          <rect x="5" width="3" height="12" fill={cross[1]} />
          <rect y="4.5" width="18" height="3" fill={cross[1]} />
        </>
      )}
    </svg>
  )
}

const AVATAR_COLORS = [
  '#7C3AED',
  '#0E7490',
  '#15803D',
  '#A16207',
  '#C2410C',
  '#BE185D',
  '#1D4ED8',
  '#0F766E',
  '#475569',
]

function initials(name) {
  if (/^id\s/i.test(name)) return 'ID'
  const words = name.trim().split(/\s+/)
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return words[0].slice(0, 2).toUpperCase()
}

function Avatar({ id, name }) {
  return (
    <span
      className="pd-ava"
      style={{ background: AVATAR_COLORS[id % AVATAR_COLORS.length] }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}

const ZONE = 'Europe/Moscow'
const REFERENCE = Date.UTC(2026, 11, 4, 9, 20)

function weekdayLine({ now, zone }) {
  const text = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: zone,
  }).format(now)
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function clock({ now, zone }, minutesAgo) {
  return new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: zone,
  }).format(now - minutesAgo * 60_000)
}

const NBSP = ' '

function usd(cents, compact) {
  const whole = Math.floor(cents / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)
  const rest = cents % 100
  if (compact && rest === 0) return '$' + whole
  return '$' + whole + '.' + String(rest).padStart(2, '0')
}

const MENU = [
  { key: 'home', label: 'Главная', icon: 'home', group: 'core' },
  { key: 'clients', label: 'Клиенты', icon: 'users', group: 'core' },
  { key: 'support', label: 'Поддержка', icon: 'chat', group: 'core', badge: 2 },
  { key: 'money', label: 'Деньги', icon: 'card', group: 'core', badge: 1 },
  { key: 'tariffs', label: 'Тарифы', icon: 'tag', group: 'core' },
  { key: 'infra', label: 'Инфраструктура', icon: 'server', group: 'core' },
  { key: 'broadcast', label: 'Рассылки', icon: 'send', group: 'module' },
  { key: 'promo', label: 'Промокоды', icon: 'percent', group: 'module' },
  { key: 'referral', label: 'Рефералы', icon: 'share', group: 'module' },
  { key: 'modules', label: 'Модули', icon: 'blocks', group: 'system' },
  { key: 'audit', label: 'Журнал действий', icon: 'book', group: 'system' },
  { key: 'webhooks', label: 'Уведомления платёжек', icon: 'receipt', group: 'system' },
  { key: 'settings', label: 'Настройки', icon: 'sliders', group: 'system' },
]

const TABS = [
  { key: 'home', label: 'Главная', icon: 'home' },
  { key: 'clients', label: 'Клиенты', icon: 'users' },
  { key: 'support', label: 'Поддержка', icon: 'chat', badge: 2 },
  { key: 'money', label: 'Деньги', icon: 'card', badge: 1 },
  { key: 'more', label: 'Ещё', icon: 'more' },
]

const BARS = [24, 21, 23, 26, 20, 22, 25, 21, 19, 24, 23, 27, 26, 19]

const TODAY = { revenue: 26451, month: 987420, fresh: 64, paid: 9 }

const NODES = [
  { name: 'NL-1', country: 'NL', place: 'Нидерланды', online: 412 },
  { name: 'NL-2', country: 'NL', place: 'Нидерланды', online: 0, down: 14 },
  { name: 'DE-1', country: 'DE', place: 'Германия', online: 356, traffic: 92 },
  { name: 'FI-1', country: 'FI', place: 'Финляндия', online: 201 },
  { name: 'SE-1', country: 'SE', place: 'Швеция', online: 77 },
  { name: 'PL-1', country: 'PL', place: 'Польша', online: 88 },
  { name: 'RU-1', country: 'RU', place: 'Россия', online: 69 },
]

const FEED = [
  {
    key: 'pay-1',
    kinds: ['highlights', 'payments'],
    who: 'Артём Васильев',
    id: 4127,
    what: 'оплата «Стандарт» на 3 месяца',
    note: usd(1299) + ' · карта',
    when: '2 мин',
  },
  {
    key: 'node-nl2',
    kinds: ['highlights', 'nodes'],
    node: 'NL-2',
    what: 'не отвечает',
    down: 14,
    message: 'connect ETIMEDOUT',
    when: '14 мин',
  },
  {
    key: 'ticket-1',
    kinds: ['highlights', 'support'],
    who: 'Ксения Смирнова',
    id: 3381,
    what: 'обращение в поддержку',
    note: '«Не подключается на iPhone»',
    reply: true,
    when: '21 мин',
  },
  {
    key: 'client-1',
    kinds: ['highlights'],
    who: 'Иван Петров',
    id: 5902,
    what: 'новый клиент из бота',
    note: 'Метка tg_ads_dec',
    when: '26 мин',
  },
  {
    key: 'pay-2',
    kinds: ['highlights', 'payments'],
    who: 'Олег Новиков',
    id: 2210,
    what: 'оплата «Семья» на 1 месяц',
    note: usd(799) + ' · криптовалюта, USDT',
    when: '38 мин',
  },
  {
    key: 'answer-1',
    kinds: ['support'],
    who: 'Алексей Морозов',
    id: 1544,
    what: 'ответ поддержки',
    note: '«Как добавить второе устройство»',
    when: '44 мин',
  },
  {
    key: 'client-2',
    kinds: ['highlights'],
    who: 'Мария Лебедева',
    id: 6034,
    what: 'новый клиент из мини-приложения',
    note: 'По промо-ссылке',
    when: '47 мин',
  },
  {
    key: 'topup-1',
    kinds: ['highlights', 'payments'],
    who: 'Павел Соколов',
    id: 2875,
    what: 'пополнение баланса',
    note: usd(1000) + ' · карта',
    when: '52 мин',
  },
  {
    key: 'pay-3',
    kinds: ['highlights', 'payments'],
    who: 'Дмитрий Ковалёв',
    id: 1875,
    what: 'оплата «Старт» на 1 месяц',
    note: '150 звёзд · звёзды Telegram',
    when: '1 ч',
  },
  {
    key: 'bonus-1',
    kinds: ['payments'],
    who: 'id 7412',
    id: 7412,
    wallet: true,
    what: 'бонус за привязку почты',
    note: usd(50),
    when: '1 ч',
  },
  {
    key: 'ticket-2',
    kinds: ['highlights', 'support'],
    who: 'Елена Кузнецова',
    id: 4630,
    what: 'обращение в поддержку',
    note: '«Не пришла ссылка на подписку»',
    reply: true,
    when: '1 ч',
  },
  {
    key: 'refund-1',
    kinds: ['highlights', 'payments'],
    who: 'Наталья Орлова',
    id: 3954,
    what: 'возврат',
    note: usd(499),
    tone: 'warn',
    when: '2 ч',
  },
  {
    key: 'node-de1-up',
    kinds: ['highlights', 'nodes'],
    node: 'DE-1',
    what: 'снова в сети',
    when: '3 ч',
  },
  {
    key: 'node-de1-down',
    kinds: ['highlights', 'nodes'],
    node: 'DE-1',
    what: 'не отвечает',
    down: 191,
    message: 'connect ECONNREFUSED',
    when: '3 ч',
  },
]

const CHIPS = [
  ['highlights', 'Всё'],
  ['payments', 'Деньги'],
  ['support', 'Поддержка'],
  ['nodes', 'Ноды'],
]

function Rail() {
  let lastGroup = null
  return (
    <nav className="pd-rail" aria-label="Меню демонстрационной админки">
      <div className="pd-rail-logo">
        <span className="pd-mark">S</span>
        <span className="pd-lbl">STEALTHNET</span>
      </div>
      {MENU.map((item) => {
        const separator = lastGroup !== null && item.group !== lastGroup
        lastGroup = item.group
        return (
          <span key={item.key} className="pd-contents">
            {separator ? <span className="pd-rail-sep" aria-hidden="true" /> : null}
            <span className="pd-rail-item" aria-current={item.key === 'home' ? 'page' : undefined}>
              <span className="pd-rail-icon">
                <Icon name={item.icon} />
                {item.badge ? <span className="pd-rail-dot" /> : null}
              </span>
              <span className="pd-lbl pd-grow">{item.label}</span>
              {item.badge ? <span className="pd-lbl pd-rail-count">{item.badge}</span> : null}
            </span>
          </span>
        )
      })}
      <span className="pd-rail-fill" />
      <span className="pd-rail-item pd-quiet">
        <span className="pd-rail-icon">
          <Icon name="sun" />
        </span>
        <span className="pd-lbl">Светлая тема</span>
      </span>
      <span className="pd-rail-item pd-quiet">
        <span className="pd-rail-icon">
          <Icon name="pin" />
        </span>
        <span className="pd-lbl">Закрепить меню</span>
      </span>
      <span className="pd-who">
        <span className="pd-who-ava">А</span>
        <span className="pd-lbl pd-who-text">
          <b>admin@vpn.example</b>
          <small>Владелец</small>
        </span>
      </span>
    </nav>
  )
}

function TabBar() {
  return (
    <div className="pd-tabbar" aria-hidden="true">
      {TABS.map((tab) => (
        <span key={tab.key} className={tab.key === 'home' ? 'pd-tab pd-tab-on' : 'pd-tab'}>
          <span className="pd-tab-icon">
            <Icon name={tab.icon} size={21} />
            {tab.badge ? <span className="pd-tab-badge">{tab.badge}</span> : null}
          </span>
          {tab.label}
        </span>
      ))}
    </div>
  )
}

function Bars() {
  const max = Math.max(...BARS)
  return (
    <span className="pd-bars" aria-hidden="true">
      {BARS.map((value, index) => (
        <span
          key={index}
          className={index === BARS.length - 1 ? 'pd-on' : undefined}
          style={{ height: Math.max(4, Math.round((value / max) * 34)) + 'px' }}
        />
      ))}
    </span>
  )
}

function Feed({ time, fixed, restart }) {
  const [filter, setFilter] = useState('highlights')
  const items = [
    ...(fixed === 'done'
      ? [
          {
            key: 'node-nl2-up',
            kinds: ['highlights', 'nodes'],
            node: 'NL-2',
            what: 'снова в сети',
            when: 'только что',
          },
        ]
      : []),
    ...FEED,
  ]
    .filter((item) => item.kinds.includes(filter))
    .slice(0, 6)
  return (
    <section className="pd-sec pd-feed" aria-labelledby="pd-feed-h">
      <div className="pd-feedhead">
        <h4 id="pd-feed-h" className="pd-h2">
          Что происходит
        </h4>
        <div className="pd-chips" role="group" aria-label="Фильтр ленты">
          {CHIPS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul className="pd-rows" aria-live="polite">
        {items.map((item) => {
          const solved = item.key === 'node-nl2' && fixed === 'done'
          return (
            <li key={item.key} className="pd-row">
              {item.node || item.wallet ? (
                <span className="pd-ava pd-ava-icon" aria-hidden="true">
                  <Icon name={item.node ? 'server' : 'card'} size={18} />
                </span>
              ) : (
                <Avatar id={item.id} name={item.who} />
              )}
              <span className="pd-text">
                <span className="pd-line">
                  {item.node ? (
                    <>
                      <b>Нода {item.node}</b> {item.what}
                    </>
                  ) : (
                    <>
                      <b>{item.who}</b>: {item.what}
                    </>
                  )}
                </span>
                {item.node && item.down ? (
                  <span className="pd-note pd-bad">
                    С {clock(time, item.down)} · {item.message}
                  </span>
                ) : item.note ? (
                  <span className={item.tone ? 'pd-note pd-' + item.tone : 'pd-note'}>
                    {item.note}
                  </span>
                ) : null}
              </span>
              {item.key === 'node-nl2' && !solved ? (
                <button
                  type="button"
                  className="pd-b34"
                  onClick={restart}
                  disabled={fixed === 'busy'}
                >
                  {fixed === 'busy' ? 'Перезапускаем…' : 'Перезапустить'}
                </button>
              ) : null}
              {item.reply ? <span className="pd-b34">Ответить</span> : null}
              <span className="pd-time">{item.when}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Nodes({ fixed }) {
  const nodes = NODES.map((node) =>
    node.name === 'NL-2' && fixed === 'done' ? { ...node, down: 0, online: 12 } : node,
  )
  const online = nodes.filter((node) => !node.down).length
  return (
    <section className="pd-sec pd-side-sec" aria-labelledby="pd-nodes-h">
      <div className="pd-feedhead">
        <h4 id="pd-nodes-h" className="pd-h2">
          Ноды
        </h4>
        <span className="pd-small pd-muted">
          {online} из {nodes.length} в сети
        </span>
      </div>
      {nodes.map((node) => (
        <div key={node.name} className="pd-node">
          <span className="pd-code">{node.name}</span>
          <span className="pd-city">
            <Flag code={node.country} />
            <span className="pd-place">{node.place}</span>
          </span>
          <span className="pd-state">
            {node.down ? (
              <span className="pd-bad pd-strong">
                <span className="pd-dot pd-dot-bad" />
                Не отвечает {node.down} мин
              </span>
            ) : (
              <span>
                <span className="pd-dot" />
                {node.online} онлайн
              </span>
            )}
            {node.traffic ? <span className="pd-warn"> · трафик {node.traffic}%</span> : null}
          </span>
        </div>
      ))}
    </section>
  )
}

function Home({ time }) {
  const [fixed, setFixed] = useState('no')
  useEffect(() => {
    if (fixed !== 'busy') return
    const timer = setTimeout(() => setFixed('done'), 1600)
    return () => clearTimeout(timer)
  }, [fixed])
  const allUp = fixed === 'done'
  return (
    <div className="pd-hm">
      <div className="pd-phone-head" aria-hidden="true">
        <span className="pd-mark">S</span>
        <span className="pd-phone-title">Главная</span>
        <span className="pd-round">
          <Icon name="search" size={18} />
        </span>
        <span className="pd-round">
          <Icon name="sun" size={18} />
        </span>
      </div>
      <header className="pd-hm-head">
        <div className="pd-hm-title">
          <span className="pd-hm-date">{weekdayLine(time)}</span>
          <h3>Главная</h3>
        </div>
        <label className="pd-search">
          <Icon name="search" size={16} stroke={1.9} />
          <input type="search" placeholder="Найти клиента или платёж" aria-label="Поиск клиента" />
        </label>
        <span className="pd-btn-main">
          <Icon name="plus" size={16} stroke={2.4} />
          Выдать подписку
        </span>
      </header>
      <section className="pd-sec pd-today" aria-label="Сегодня">
        <div className="pd-money">
          <span className="pd-cap">Заработали сегодня</span>
          <span className="pd-big-row">
            <span className="pd-big">{usd(TODAY.revenue, true)}</span>
            <Bars />
          </span>
          <span className="pd-muted">
            <b className="pd-up">+12%</b> к этому времени вчера ·{' '}
            <span className="pd-nowrap">за месяц {usd(TODAY.month, true)}</span>
          </span>
        </div>
        <div className="pd-stat">
          <span className="pd-cap">Новые клиенты</span>
          <span className="pd-num">{TODAY.fresh}</span>
          <span className="pd-muted pd-sub">{TODAY.paid} уже с оплатой</span>
        </div>
        <div className="pd-stat">
          <span className="pd-cap">Онлайн сейчас</span>
          <span className="pd-num">{allUp ? '1' + NBSP + '215' : '1' + NBSP + '203'}</span>
          <span className={allUp ? 'pd-muted pd-sub' : 'pd-bad pd-sub'}>
            {allUp ? 'Все ноды в сети' : 'Одна нода не отвечает'}
          </span>
        </div>
        <div className="pd-stat">
          <span className="pd-cap">Активные подписки</span>
          <span className="pd-num">2{NBSP}146</span>
          <span className="pd-muted pd-sub">61 истекает за 3 дня</span>
        </div>
      </section>
      <div className="pd-cols">
        <Feed time={time} fixed={fixed} restart={() => setFixed('busy')} />
        <div className="pd-side">
          <Nodes fixed={fixed} />
        </div>
      </div>
      <TabBar />
    </div>
  )
}

export default function PanelDemo({ now = REFERENCE }) {
  const [time, setTime] = useState({ now, zone: ZONE })
  useEffect(() => {
    setTime({ now: Date.now(), zone: undefined })
  }, [])
  return (
    <figure className="pd-demo" aria-label="Демонстрация админки STEALTHNET">
      <div className="pd-window">
        <div className="pd-chrome">
          <span className="pd-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Демо админки · /admin</span>
        </div>
        <div className="pd-frame">
          <Rail />
          <div className="pd-page" role="region" aria-label="Главная">
            <Home time={time} />
          </div>
        </div>
      </div>
      <figcaption>Демонстрационные данные</figcaption>
    </figure>
  )
}

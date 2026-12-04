import Link from 'next/link'
import {
  BarChart3,
  BookOpen,
  CircleDot,
  Download,
  Gauge,
  Gift,
  KeyRound,
  Layers,
  Link2,
  Mail,
  MessageCircle,
  MessagesSquare,
  MousePointerClick,
  Network,
  PanelsTopLeft,
  Paperclip,
  Send,
  ShieldCheck,
  Ticket,
  Trophy,
} from 'lucide-react'
import './modules.css'

const symbols = {
  'message-circle': MessageCircle,
  network: Network,
  'chart-no-axes-column-increasing': BarChart3,
  ticket: Ticket,
  gift: Gift,
  layers: Layers,
  send: Send,
  link: Link2,
  'mouse-pointer-click': MousePointerClick,
  trophy: Trophy,
  disc: CircleDot,
  mail: Mail,
  'messages-square': MessagesSquare,
  paperclip: Paperclip,
  'shield-check': ShieldCheck,
  gauge: Gauge,
  'panels-top-left': PanelsTopLeft,
  'key-round': KeyRound,
}

export default function ModuleCard({ item }) {
  const Icon = symbols[item.icon] || Layers
  const path = `/modules/${encodeURIComponent(item.slug)}/`

  return (
    <article className="module-row">
      <span className="module-row-icon" aria-hidden="true">
        <Icon size={24} strokeWidth={1.6} />
      </span>
      <div className="module-row-copy">
        <h3>
          <Link href={path} prefetch={false}>
            {item.title}
          </Link>
        </h3>
        <p>{item.description}</p>
      </div>
      <div className="module-row-tools">
        <span className="module-row-category">
          {item.category || (item.kind === 'external' ? 'Внешний' : 'Встроенный')}
        </span>
        {item.downloadUrl ? (
          <a
            className="module-row-action"
            href={item.downloadUrl}
            download={item.filename || true}
            aria-label={`Скачать модуль «${item.title}»`}
          >
            <Download size={16} aria-hidden="true" />
            {item.sourceExample ? 'Скачать ZIP' : 'Скачать модуль'}
          </a>
        ) : (
          <Link
            href={path + '#setup'}
            prefetch={false}
            className="module-row-action"
            aria-label={`Как включить модуль «${item.title}»`}
          >
            <BookOpen size={16} aria-hidden="true" />
            Как включить
          </Link>
        )}
      </div>
    </article>
  )
}

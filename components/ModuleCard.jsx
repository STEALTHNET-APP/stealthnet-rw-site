import Link from 'next/link'
import { Download, Layers, MessagesSquare, Server } from 'lucide-react'
import { fileSize } from '../data/file-size'
import './modules.css'

const symbols = {
  server: Server,
  'messages-square': MessagesSquare,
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
        <span className="module-row-meta">
          {item.version} · {fileSize(item.size)}
        </span>
        <a
          className="module-row-action"
          href={item.downloadUrl}
          aria-label={`Скачать ZIP модуля «${item.title}»`}
        >
          <Download size={16} aria-hidden="true" />
          Скачать ZIP
        </a>
      </div>
    </article>
  )
}

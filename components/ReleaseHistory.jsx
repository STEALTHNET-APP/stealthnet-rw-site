'use client'

import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { repositoryId } from '../data/github-releases.mjs'
import { repository } from '../data/project'
import useProjectReleases from './useProjectReleases'

const releaseDate = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function releaseTitle(title, tag) {
  const version = tag.replace(/^v/, '')
  if (!title || title === tag || title === version) return ''
  const prefix = title.match(/^(\S+)\s+[—–-]\s+/)
  return prefix && [version, tag].includes(prefix[1]) ? title.slice(prefix[0].length) : title
}

const noteLink = /(\[[^[\]\n]+\]\([^\s()]+\))/g
const noteLinkParts = /^\[([^[\]\n]+)\]\(([^\s()]+)\)$/
const webAddress = /^https?:\/\/[^\s<>"']+$/i

function inlineMarks(text, key) {
  return text.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2)
      return <code key={`${key}-${index}`}>{part.slice(1, -1)}</code>
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4)
      return <strong key={`${key}-${index}`}>{part.slice(2, -2)}</strong>
    return part
  })
}

function inlineNotes(text) {
  return text.split(noteLink).flatMap((part, index) => {
    const link = index % 2 === 1 && part.match(noteLinkParts)
    if (!link) return inlineMarks(part, index)
    const label = inlineMarks(link[1], index)
    if (!webAddress.test(link[2])) return label
    return (
      <a key={index} className="releases-link" href={link[2]} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  })
}

const pictureLine = /^\s*(?:!\[[^[\]\n]*\]\([^\s()]+\)\s*)+$/
const pictureItem = /!\[([^[\]\n]*)\]\(([^\s()]+)\)/g
const pictureSource = new RegExp(
  '^https://raw\\.githubusercontent\\.com/' +
    repositoryId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') +
    '/[0-9a-f]{40}/docs/changes/media/[a-z0-9][a-z0-9.-]*\\.(?:jpe?g|png)$',
)

function pictures(lines) {
  return lines
    .flatMap((line) => [...line.matchAll(pictureItem)])
    .filter((match) => pictureSource.test(match[2]))
    .map((match) => ({ alt: match[1].trim(), src: match[2] }))
}

function NoteBody({ notes, title }) {
  const blocks = notes
    .trim()
    .replace(/\r\n?/g, '\n')
    .split(/\n\s*\n/)
    .flatMap((block) => {
      const lines = block.split('\n')
      const shown = pictures(lines.filter((line) => pictureLine.test(line)))
      const text = lines.filter((line) => !pictureLine.test(line)).join('\n')
      return [...(text.trim() ? [text] : []), ...shown]
    })
  return (
    <div className="releases-note-body">
      {blocks.map((block, index) => {
        if (typeof block !== 'string') {
          return (
            <img
              className="releases-picture"
              key={index}
              src={block.src}
              alt={block.alt}
              loading="lazy"
              decoding="async"
            />
          )
        }
        const heading = block.match(/^#{1,6}\s+([^\n]+)$/)
        if (heading) {
          if (heading[1].trim() === title) return null
          return <h3 key={index}>{inlineNotes(heading[1])}</h3>
        }
        const lines = block.split('\n')
        if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
          return (
            <ul key={index}>
              {lines.map((line, i) => (
                <li key={i}>{inlineNotes(line.replace(/^\s*[-*]\s+/, ''))}</li>
              ))}
            </ul>
          )
        }
        const link = block.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/)
        if (link) {
          return link[2].startsWith(repository + '/compare/') ? (
            <a className="releases-compare" key={index} href={link[2]}>
              {link[1]}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <p key={index}>{link[1]}</p>
          )
        }
        return <p key={index}>{inlineNotes(block)}</p>
      })}
    </div>
  )
}

function ReleaseEntry({ release, isLatest }) {
  const { tag, title, notes, publishedAt, url } = release
  const info = Array.isArray(notes) ? notes.join('\n') : notes
  const date = publishedAt && new Date(publishedAt)
  const label = releaseTitle(title, tag)
  const baseUrl = repository + '/releases/tag/'
  const href = url?.startsWith(baseUrl) ? url : baseUrl + encodeURIComponent(tag)

  return (
    <li className="releases-entry">
      <article>
        <div className="releases-meta">
          {date && !Number.isNaN(date.valueOf()) && (
            <time dateTime={date.toISOString()}>{releaseDate.format(date)}</time>
          )}
          {isLatest && <span className="releases-latest">Последний релиз</span>}
        </div>
        <div className="releases-version">
          <div className="releases-version-head">
            <h2>{tag}</h2>
            <a href={href} aria-label={'Релиз ' + tag + ' на GitHub'}>
              На GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          {label && <p className="releases-title">{label}</p>}
          {info?.trim() && (
            <details className="releases-notes" open={isLatest}>
              <summary>
                Заметки к релизу
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <NoteBody notes={info} title={label} />
            </details>
          )}
        </div>
      </article>
    </li>
  )
}

export default function ReleaseHistory() {
  const { latest, recent, stale } = useProjectReleases()
  const entries = latest
    ? [latest, ...recent.filter((entry) => entry.tag !== latest.tag)]
    : recent

  if (!entries.length) {
    return (
      <p className="releases-status" role="status">
        История пока недоступна. Список версий можно посмотреть на GitHub.
      </p>
    )
  }

  return (
    <>
      {stale && (
        <p className="releases-status" role="status">
          Показана сохранённая история. Более свежие версии могут быть доступны на GitHub.
        </p>
      )}
      <ol className="releases-list" aria-label="Опубликованные версии">
        {entries.map((entry) => (
          <ReleaseEntry key={entry.tag} release={entry} isLatest={entry.tag === latest?.tag} />
        ))}
      </ol>
    </>
  )
}

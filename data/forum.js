import sanitizeHtml from 'sanitize-html'
import data from './forum.json'
import { forumSections } from './forum-sections'

export const forumRepository = 'https://github.com/' + data.repository
export const discussionsUrl = forumRepository + '/discussions'
export const newTopicUrl = discussionsUrl + '/new/choose'
export const giscusSettings = { repo: data.repository, repoId: data.repoNodeId }
export const forumFetchedAt = data.fetchedAt

function sameName(a, b) {
  return a.trim().toLocaleLowerCase('ru') === b.trim().toLocaleLowerCase('ru')
}

function fallbackSlug(category, taken) {
  let slug = /^[a-z0-9][a-z0-9-]*$/.test(category.slug)
    ? category.slug
    : 'section-' + category.id.slice(-8).toLowerCase().replace(/[^a-z0-9]/g, '')
  if (slug === 't') slug = 'section-t'
  while (taken.has(slug)) slug += '-2'
  return slug
}

function buildSections() {
  const taken = new Set(forumSections.map((section) => section.slug))
  const used = new Set()
  return data.categories
    .map((category, index) => {
      const config =
        forumSections.find((section) => !used.has(section) && section.github === category.slug) ??
        forumSections.find((section) => !used.has(section) && sameName(section.name, category.name))
      if (config) used.add(config)
      const slug = config ? config.slug : fallbackSlug(category, taken)
      taken.add(slug)
      const teamOnly = Boolean(config?.teamOnly)
      return {
        id: category.id,
        slug,
        name: category.name,
        description: category.description || config?.description || '',
        answerable: category.answerable,
        teamOnly,
        newTopicUrl: teamOnly
          ? null
          : discussionsUrl + '/new?category=' + encodeURIComponent(category.slug),
        order: config ? forumSections.indexOf(config) : forumSections.length + index,
      }
    })
    .sort((a, b) => a.order - b.order)
}

export const sections = buildSections()

const sectionById = new Map(sections.map((section) => [section.id, section]))
const pinned = new Set(data.pinned)

function byActivity(a, b) {
  return Date.parse(b.activityAt) - Date.parse(a.activityAt)
}

export const topics = data.discussions
  .filter((topic) => sectionById.has(topic.category))
  .map((topic) => ({
    ...topic,
    section: sectionById.get(topic.category),
    pinned: pinned.has(topic.number),
  }))
  .sort(byActivity)

export function findSection(slug) {
  return sections.find((section) => section.slug === slug)
}

export function findTopic(number) {
  return topics.find((topic) => String(topic.number) === String(number))
}

export function sectionTopics(section) {
  const list = topics.filter((topic) => topic.section === section)
  return [...list.filter((topic) => topic.pinned), ...list.filter((topic) => !topic.pinned)]
}

export function sectionSummary(section) {
  const list = topics.filter((topic) => topic.section === section)
  return { count: list.length, latest: list[0] ?? null }
}

export function freshTopics(limit) {
  return topics.slice(0, limit)
}

const headings = { h1: 'h3', h2: 'h4', h3: 'h5', h4: 'h6', h5: 'h6', h6: 'h6' }

function link(tagName, attribs) {
  const href = (attribs.href || '').trim()
  const absolute = href.startsWith('/') && !href.startsWith('//') ? 'https://github.com' + href : href
  if (!/^(https?:|mailto:)/i.test(absolute)) return { tagName, attribs: {} }
  return { tagName, attribs: { href: absolute, rel: 'nofollow ugc noopener' } }
}

const cleanOptions = {
  allowedTags: [
    'p', 'br', 'hr', 'h3', 'h4', 'h5', 'h6', 'strong', 'b', 'em', 'i', 'del', 's', 'ins', 'sub',
    'sup', 'kbd', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'a', 'img',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'details', 'summary', 'input', 'video',
  ],
  allowedAttributes: {
    a: ['href', 'rel'],
    img: ['src', 'alt', 'title', 'width', 'height', 'loading', 'decoding'],
    th: ['align', 'colspan', 'rowspan'],
    td: ['align', 'colspan', 'rowspan'],
    ol: ['start'],
    input: ['type', 'checked', 'disabled'],
    video: ['src', 'controls', 'preload', 'playsinline'],
    details: ['open'],
  },
  allowedSchemes: ['https', 'http', 'mailto'],
  allowedSchemesByTag: { img: ['https'], video: ['https'] },
  allowProtocolRelative: false,
  transformTags: {
    ...headings,
    a: link,
    img: (tagName, attribs) => ({
      tagName,
      attribs: {
        ...attribs,
        src: /^https:\/\//i.test(attribs.src || '') ? attribs.src : '',
        loading: 'lazy',
        decoding: 'async',
      },
    }),
    input: (tagName, attribs) => ({
      tagName,
      attribs:
        attribs.type === 'checkbox'
          ? { type: 'checkbox', disabled: '', ...('checked' in attribs ? { checked: '' } : {}) }
          : { type: 'hidden' },
    }),
    video: (tagName, attribs) => ({
      tagName,
      attribs: { src: attribs.src, controls: '', preload: 'metadata', playsinline: '' },
    }),
  },
  exclusiveFilter: (frame) =>
    (frame.tag === 'img' && !frame.attribs.src) ||
    (frame.tag === 'input' && frame.attribs.type !== 'checkbox'),
}

export function cleanHtml(html) {
  return sanitizeHtml(html || '', cleanOptions)
}

const entities = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&amp;': '&' }

export function plainText(html, length) {
  const text = sanitizeHtml(html || '', { allowedTags: [], allowedAttributes: {} })
    .replace(/&(?:lt|gt|quot|#39|amp);/g, (entity) => entities[entity])
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > length ? text.slice(0, length - 1).trimEnd() + '…' : text
}

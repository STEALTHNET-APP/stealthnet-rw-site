'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, Search, SearchX, X } from 'lucide-react'
import ModuleCard from './ModuleCard'

const types = [
  ['all', 'Все модули'],
  ['builtin', 'Встроенные'],
  ['external', 'Внешние'],
]

const initial = { query: '', category: '', kind: 'all' }

function readFilters(params, categories) {
  const { q, category, kind } = params
  return {
    query: typeof q === 'string' ? q : '',
    category: categories.includes(category) ? category : '',
    kind: types.some(([key]) => key === kind) ? kind : 'all',
  }
}

function searchable(value) {
  return value.toLocaleLowerCase('ru').replaceAll('ё', 'е')
}

function countLabel(count) {
  if (count % 10 === 1 && count % 100 !== 11) return 'модуль'
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return 'модуля'
  return 'модулей'
}

export default function CatalogBrowser({ items, categories }) {
  const [filters, setFilters] = useState(initial)

  useEffect(() => {
    const read = () => {
      const params = Object.fromEntries(new URLSearchParams(window.location.search))
      setFilters(readFilters(params, categories))
    }
    const wanted = new URLSearchParams(window.location.search).get('module')
    const target = wanted && items.find((item) => item.slug === wanted)
    if (target) {
      window.location.replace(`/modules/${encodeURIComponent(target.slug)}/`)
      return
    }
    read()
    window.addEventListener('popstate', read)
    return () => window.removeEventListener('popstate', read)
  }, [items, categories])

  function changeFilters(update) {
    const next = { ...filters, ...update }
    setFilters(next)
    const url = new URL(window.location.href)
    const values = {
      q: next.query,
      category: next.category,
      kind: next.kind === 'all' ? '' : next.kind,
    }
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    window.history.replaceState(null, '', url)
  }

  const words = searchable(filters.query.trim()).split(/\s+/).filter(Boolean)
  const matches = items.filter((item) => {
    if (filters.kind !== 'all' && item.kind !== filters.kind) return false
    if (filters.category && item.category !== filters.category) return false
    const text = searchable([item.title, item.description, item.category, item.slug].join(' '))
    return words.every((word) => text.includes(word))
  })

  const hasFilters = Boolean(filters.query || filters.category || filters.kind !== 'all')

  return (
    <section className="catalog-browser" aria-label="Модули">
      <div className="catalog-controls">
        <div className="catalog-kinds" role="group" aria-label="Тип модуля">
          {types.map(([kind, label]) => (
            <button
              type="button"
              key={kind}
              aria-pressed={kind === filters.kind}
              onClick={() => changeFilters({ kind })}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="catalog-fields">
          <div className="catalog-select">
            <select
              aria-label="Категория модуля"
              value={filters.category}
              onChange={(event) => changeFilters({ category: event.target.value })}
            >
              <option value="">Все категории</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          <div className="catalog-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              aria-label="Поиск модулей"
              placeholder="Поиск модулей"
              value={filters.query}
              onChange={(event) => changeFilters({ query: event.target.value })}
            />
          </div>
        </div>
      </div>
      <div className="catalog-results-line">
        <p role="status" aria-live="polite">
          {matches.length} {countLabel(matches.length)}
        </p>
        {hasFilters && matches.length > 0 && (
          <button type="button" onClick={() => changeFilters(initial)}>
            <X size={14} aria-hidden="true" />
            Сбросить фильтры
          </button>
        )}
      </div>
      {matches.length > 0 && (
        <div className="module-index">
          {matches.map((item) => (
            <ModuleCard item={item} key={item.slug} />
          ))}
        </div>
      )}
      {!matches.length && (
        <div className="catalog-empty">
          <SearchX size={32} strokeWidth={1.4} aria-hidden="true" />
          <h2>Модулей не найдено</h2>
          <p>Попробуйте другое название или посмотрите весь каталог.</p>
          <button type="button" onClick={() => changeFilters(initial)}>
            Показать все модули
          </button>
        </div>
      )}
    </section>
  )
}

'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { fetchReleases, repository, repositoryId } from '../data/github-releases.mjs'
import snapshot from '../data/release-snapshot.json'

const ReleaseContext = createContext(snapshot)
const interval = 10 * 60 * 1000
const cacheKey = repositoryId + '/releases/v1'

function validRelease(value) {
  return (
    value &&
    typeof value.tag === 'string' &&
    typeof value.title === 'string' &&
    typeof value.notes === 'string' &&
    Number.isFinite(Date.parse(value.publishedAt)) &&
    value.url === repository + '/releases/tag/' + encodeURIComponent(value.tag)
  )
}

function readCache() {
  try {
    const stored = JSON.parse(localStorage.getItem(cacheKey))
    if (
      stored &&
      (stored.latest === null || validRelease(stored.latest)) &&
      Array.isArray(stored.recent) &&
      stored.recent.every(validRelease) &&
      Number.isFinite(stored.checkedAt) &&
      stored.checkedAt > snapshot.checkedAt &&
      stored.checkedAt <= Date.now()
    )
      return stored
  } catch {}
  return snapshot
}

export function ProjectReleasesProvider({ children }) {
  const [feed, setFeed] = useState(snapshot)

  useEffect(() => {
    let active = true
    let pending = false
    let current = readCache()
    let nextCheck = current.stale ? 0 : current.checkedAt + interval
    let timer
    setFeed(current)

    async function refresh() {
      clearTimeout(timer)
      if (document.hidden || pending) return
      if (Date.now() >= nextCheck) {
        pending = true
        try {
          const updated = await fetchReleases(current)
          if (!active) return
          current = updated
          try {
            localStorage.setItem(cacheKey, JSON.stringify(updated))
          } catch {}
        } catch {
          if (!active) return
          current = { ...current, stale: true }
        } finally {
          pending = false
        }
        setFeed(current)
        nextCheck = Date.now() + interval
      }
      if (active) timer = setTimeout(refresh, Math.max(0, nextCheck - Date.now()))
    }

    function reconnect() {
      if (current.stale) nextCheck = 0
      refresh()
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('online', reconnect)
    return () => {
      active = false
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('online', reconnect)
    }
  }, [])

  return <ReleaseContext.Provider value={feed}>{children}</ReleaseContext.Provider>
}

export default function useProjectReleases() {
  return useContext(ReleaseContext)
}

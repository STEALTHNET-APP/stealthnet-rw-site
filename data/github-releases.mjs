export const repositoryId = 'STEALTHNET-APP/STEALTHNET-RW-SYSTEM'
export const repository = 'https://github.com/' + repositoryId
const api = 'https://api.github.com/repos/' + repositoryId + '/releases'

function publicRelease(record) {
  if (!record || record.draft !== false || record.prerelease !== false) return null
  const tag = record.tag_name
  if (
    typeof tag !== 'string' ||
    !tag.trim() ||
    !Number.isFinite(Date.parse(record.published_at))
  ) {
    return null
  }
  return {
    tag,
    title: record.name?.trim() || tag,
    publishedAt: record.published_at,
    url: repository + '/releases/tag/' + encodeURIComponent(tag),
    notes: record.body?.trim() || '',
  }
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    credentials: 'omit',
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) {
    const error = new Error('GitHub HTTP ' + response.status)
    error.status = response.status
    throw error
  }
  return response.json()
}

export async function fetchReleases(previous) {
  const [head, history] = await Promise.allSettled([
    getJson(api + '/latest').then((record) => {
      const release = publicRelease(record)
      if (!release) throw new Error('Invalid latest release')
      return release
    }),
    getJson(api + '?per_page=30').then((records) =>
      records.map(publicRelease).filter(Boolean).slice(0, 6),
    ),
  ])
  if (head.status === 'rejected' && history.status === 'rejected') throw head.reason
  const recent = history.status === 'fulfilled' ? history.value : previous.recent
  const noStableReleases =
    head.status === 'rejected' &&
    head.reason.status === 404 &&
    history.status === 'fulfilled' &&
    !recent.length
  const latest =
    head.status === 'fulfilled'
      ? head.value
      : noStableReleases
        ? null
        : (previous.latest ?? recent[0] ?? null)
  return {
    latest,
    recent,
    checkedAt: Date.now(),
    stale: (!noStableReleases && head.status === 'rejected') || history.status === 'rejected',
  }
}

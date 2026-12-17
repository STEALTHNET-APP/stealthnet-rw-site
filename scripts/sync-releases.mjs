import { readFile, rename, writeFile } from 'node:fs/promises'
import { fetchReleases } from '../data/github-releases.mjs'

const file = new URL('../data/release-snapshot.json', import.meta.url)
const temporary = new URL(file.href + '.' + process.pid + '.tmp')
const previous = JSON.parse(await readFile(file, 'utf8'))
let feed
try {
  feed = await fetchReleases(previous, process.env.GITHUB_TOKEN)
} catch (error) {
  console.warn('GitHub недоступен. Используется сохранённый список релизов.', error.message)
  if (!previous.stale) feed = { ...previous, stale: true }
}
if (feed) {
  await writeFile(temporary, JSON.stringify(feed, null, 2) + '\n')
  await rename(temporary, file)
  console.log('Релиз STEALTHNET:', feed.latest?.tag ?? 'нет стабильных релизов')
}

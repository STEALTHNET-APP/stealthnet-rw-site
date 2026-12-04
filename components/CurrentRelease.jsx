'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { repository } from '../data/project'
import useProjectReleases from './useProjectReleases'

export function ReleaseBadge() {
  const { latest, stale } = useProjectReleases()
  return (
    <a
      className="sh-release"
      href={latest?.url ?? repository + '/releases/latest'}
      title={stale && latest ? 'Последняя сохранённая версия' : 'Релиз на GitHub'}
    >
      STEALTHNET RW SYSTEM <span>/</span> <b>{latest?.tag ?? 'GitHub Releases'}</b>
    </a>
  )
}

export function InstallRelease() {
  const { latest, stale } = useProjectReleases()
  return (
    <div className="install-release">
      {latest && (
        <span>
          {stale ? 'Сохранённая версия' : 'Стабильная версия'}{' '}
          <a href={latest.url}>{latest.tag}</a>
        </span>
      )}
      <Link href="/releases/">
        История релизов <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}

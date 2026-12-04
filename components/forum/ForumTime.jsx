'use client'

import { useEffect, useState } from 'react'

const fixed = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
const clock = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' })
const thisYear = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })
const otherYear = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function dayStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

function localLabel(date) {
  const now = new Date()
  const days = Math.round((dayStart(now) - dayStart(date)) / 86400000)
  if (days === 0) return 'сегодня в ' + clock.format(date)
  if (days === 1) return 'вчера в ' + clock.format(date)
  if (date.getFullYear() === now.getFullYear()) return thisYear.format(date)
  return otherYear.format(date)
}

export default function ForumTime({ iso }) {
  const [label, setLabel] = useState(null)

  useEffect(() => {
    setLabel(localLabel(new Date(iso)))
  }, [iso])

  return <time dateTime={iso}>{label ?? fixed.format(new Date(iso))}</time>
}

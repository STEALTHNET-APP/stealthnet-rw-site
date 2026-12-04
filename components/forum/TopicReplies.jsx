'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageSquarePlus } from 'lucide-react'

const options = {
  mapping: 'number',
  strict: '0',
  'reactions-enabled': '1',
  'emit-metadata': '0',
  'input-position': 'top',
  theme: 'transparent_dark',
  lang: 'ru',
}

export default function TopicReplies({ repo, repoId, number, locked, children }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('giscus')) setOpen(true)
  }, [])

  useEffect(() => {
    const target = box.current
    if (!open || !target) return
    const frame = document.createElement('div')
    frame.className = 'giscus'
    const script = document.createElement('script')
    script.src = 'https://giscus.app/client.js'
    script.async = true
    script.crossOrigin = 'anonymous'
    const settings = { ...options, repo, 'repo-id': repoId, term: String(number) }
    for (const [key, value] of Object.entries(settings)) script.setAttribute('data-' + key, value)
    target.append(frame, script)
    return () => target.replaceChildren()
  }, [open, repo, repoId, number])

  if (open) {
    return (
      <section className="forum-reply" aria-label="Ответы и новый ответ">
        <div className="forum-giscus" ref={box} />
      </section>
    )
  }

  return (
    <>
      {children}
      <section className="forum-reply" aria-label="Ответить">
        {locked ? (
          <p>Тема закрыта для новых ответов.</p>
        ) : (
          <>
            <button type="button" className="button primary" onClick={() => setOpen(true)}>
              <MessageSquarePlus size={17} aria-hidden="true" />
              Ответить
            </button>
            <p>Ответ публикуется через аккаунт GitHub и сразу появляется в обсуждении на GitHub.</p>
          </>
        )}
      </section>
    </>
  )
}

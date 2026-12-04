'use client'

import { useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { installCommand } from '../data/project'

export default function CopyCommand() {
  const [status, setStatus] = useState('idle')

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(installCommand)
      setStatus('copied')
    } catch {
      const selection = window.getSelection()
      const command = document.getElementById('install-command')
      if (selection && command) {
        const range = document.createRange()
        range.selectNodeContents(command)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setStatus('selected')
    }
  }

  return (
    <div className="command-box">
      <div className="command-head">
        <span>
          <Terminal size={16} aria-hidden="true" />
          Терминал сервера
        </span>
        <button type="button" onClick={copyCommand}>
          {status === 'copied' ? <Check size={15} /> : <Copy size={15} />}
          {status === 'copied' ? 'Скопировано' : 'Копировать'}
        </button>
      </div>
      <code id="install-command">{installCommand}</code>
      <span
        className={status === 'selected' ? 'copy-notice' : 'visually-hidden'}
        role="status"
      >
        {status === 'copied' && 'Команда скопирована'}
        {status === 'selected' && 'Команда выделена. Скопируйте её сочетанием Ctrl+C или ⌘C.'}
      </span>
    </div>
  )
}

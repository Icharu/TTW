import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageProvider'
import { CheckIcon, CopyIcon } from './icons'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers or contexts without the async clipboard API
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

/** Copy button whose icon cross-fades copy → check (both stay mounted so either state can animate). */
export function CopyButton({ text, label }: { text: string; label?: string }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = async () => {
    if (!(await copyText(text))) return
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button type="button" className="copy-btn" data-copied={copied} onClick={onClick} aria-label={`${t.ui.copy}${label ? `: ${label}` : ''}`}>
      <span className="copy-btn__icons" aria-hidden>
        <CopyIcon size={16} className="copy-btn__icon copy-btn__icon--copy" />
        <CheckIcon size={16} className="copy-btn__icon copy-btn__icon--check" />
      </span>
      <span className="copy-btn__label">{copied ? t.ui.copied : t.ui.copy}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? t.ui.copied : ''}
      </span>
    </button>
  )
}

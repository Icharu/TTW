import type { CSSProperties } from 'react'
import { LANG_META, useLang } from '../i18n/LanguageProvider'
import { LANGS } from '../i18n/resolve'

const HTML_LANG = { en: 'en', pt: 'pt-BR', zh: 'zh-Hans' } as const

/** Three-way segmented control; the pill slides under the active language. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  const index = LANGS.indexOf(lang)

  return (
    <div
      className={`lang-switch ${className}`.trim()}
      role="group"
      aria-label={t.ui.language}
      style={{ '--active': index } as CSSProperties}
    >
      <span className="lang-switch__pill" aria-hidden />
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className="lang-switch__btn"
          lang={HTML_LANG[code]}
          aria-pressed={lang === code}
          title={LANG_META[code].name}
          onClick={() => setLang(code)}
        >
          <span aria-hidden>{LANG_META[code].short}</span>
          <span className="sr-only">{LANG_META[code].name}</span>
        </button>
      ))}
    </div>
  )
}

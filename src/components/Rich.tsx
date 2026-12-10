import { Fragment, type ReactNode } from 'react'
import { tokenize, type Token } from '../lib/rich'
import { useLang } from '../i18n/LanguageProvider'

function renderTokens(tokens: Token[], newTab: string): ReactNode[] {
  return tokens.map((token, i) => {
    switch (token.type) {
      case 'text':
        return <Fragment key={i}>{token.value}</Fragment>
      case 'code':
        return <code key={i}>{token.value}</code>
      case 'strong':
        return <strong key={i}>{renderTokens(token.children, newTab)}</strong>
      case 'em':
        return <em key={i}>{renderTokens(token.children, newTab)}</em>
      case 'link': {
        const external = /^https?:/i.test(token.href)
        return (
          <a key={i} href={token.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {renderTokens(token.children, newTab)}
            {external && <span className="sr-only"> {newTab}</span>}
          </a>
        )
      }
    }
  })
}

/** Renders translation strings with **strong**, *em*, `code` and [links](url); {vars} are filled first. */
export function Rich({ text, vars }: { text: string; vars?: Record<string, string> }) {
  const { t } = useLang()
  const filled = vars ? text.replace(/\{([a-z]+)\}/g, (match, key: string) => vars[key] ?? match) : text
  return <>{renderTokens(tokenize(filled), t.ui.newTab)}</>
}

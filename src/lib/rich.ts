/**
 * A tiny inline-markup reader for the translation files: **strong**, *em*, `code`, [label](url).
 * It builds a token tree that React renders as elements, so no HTML string is ever injected.
 */
export type Token =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'strong'; children: Token[] }
  | { type: 'em'; children: Token[] }
  | { type: 'link'; href: string; children: Token[] }

const PATTERN = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)|\*([^*\s][^*]*?)\*/gu

const SAFE_HREF = /^(https?:\/\/|mailto:|#)/i

export function tokenize(input: string): Token[] {
  const out: Token[] = []
  let last = 0

  const pushText = (value: string) => {
    if (!value) return
    const prev = out[out.length - 1]
    if (prev?.type === 'text') prev.value += value
    else out.push({ type: 'text', value })
  }

  for (const m of input.matchAll(PATTERN)) {
    const start = m.index ?? 0
    pushText(input.slice(last, start))
    const [, strong, code, label, href, em] = m
    if (strong !== undefined) out.push({ type: 'strong', children: tokenize(strong) })
    else if (code !== undefined) out.push({ type: 'code', value: code })
    else if (label !== undefined && href !== undefined) {
      if (SAFE_HREF.test(href)) out.push({ type: 'link', href, children: tokenize(label) })
      else pushText(label)
    } else if (em !== undefined) out.push({ type: 'em', children: tokenize(em) })
    last = start + m[0].length
  }

  pushText(input.slice(last))
  return out
}

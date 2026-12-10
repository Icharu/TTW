import { describe, expect, it } from 'vitest'
import { tokenize } from './rich'

describe('tokenize (inline markup used in the translations)', () => {
  it('returns plain text untouched', () => {
    expect(tokenize('Just text.')).toEqual([{ type: 'text', value: 'Just text.' }])
  })

  it('reads **strong**, *em* and `code`', () => {
    expect(tokenize('a **b** *c* `d`')).toEqual([
      { type: 'text', value: 'a ' },
      { type: 'strong', children: [{ type: 'text', value: 'b' }] },
      { type: 'text', value: ' ' },
      { type: 'em', children: [{ type: 'text', value: 'c' }] },
      { type: 'text', value: ' ' },
      { type: 'code', value: 'd' },
    ])
  })

  it('reads [links](url) and keeps the label as children', () => {
    expect(tokenize('see [ADR 0004](https://example.org/adr) now')).toEqual([
      { type: 'text', value: 'see ' },
      { type: 'link', href: 'https://example.org/adr', children: [{ type: 'text', value: 'ADR 0004' }] },
      { type: 'text', value: ' now' },
    ])
  })

  it('parses markup nested inside strong', () => {
    expect(tokenize('**run `/fixwatch`**')).toEqual([
      {
        type: 'strong',
        children: [
          { type: 'text', value: 'run ' },
          { type: 'code', value: '/fixwatch' },
        ],
      },
    ])
  })

  it('handles CJK text and full-width punctuation', () => {
    expect(tokenize('由**项目经理**确认。')).toEqual([
      { type: 'text', value: '由' },
      { type: 'strong', children: [{ type: 'text', value: '项目经理' }] },
      { type: 'text', value: '确认。' },
    ])
  })

  it('only allows http(s), mailto and in-page links', () => {
    expect(tokenize('[x](javascript:alert(1))')).toEqual([{ type: 'text', value: 'x' }])
    expect(tokenize('[top](#tale)')).toEqual([{ type: 'link', href: '#tale', children: [{ type: 'text', value: 'top' }] }])
  })
})

import { describe, expect, it } from 'vitest'
import { en } from './content/en'
import { pt } from './content/pt'
import { zh } from './content/zh'
import { REFERENCES } from '../data/references'
import { RELEASES } from '../data/project'

type Leaf = { path: string; value: string }

function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[len=${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  if (value && typeof value === 'object')
    return Object.keys(value)
      .sort()
      .flatMap((k) => shape((value as Record<string, unknown>)[k], `${path}.${k}`))
  return [`${path}:${typeof value}`]
}

function leaves(value: unknown, path = ''): Leaf[] {
  if (typeof value === 'string') return [{ path, value }]
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`))
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => leaves(v, `${path}.${k}`))
  return []
}

const translations = { pt, zh }

describe('translations', () => {
  for (const [name, content] of Object.entries(translations)) {
    it(`${name} has exactly the same structure as English`, () => {
      expect(shape(content)).toEqual(shape(en))
    })

    it(`${name} keeps every {placeholder} the English text uses`, () => {
      const enLeaves = new Map(leaves(en).map((l) => [l.path, l.value]))
      for (const leaf of leaves(content)) {
        const expected = (enLeaves.get(leaf.path) ?? '').match(/\{[a-z]+\}/g) ?? []
        const actual = leaf.value.match(/\{[a-z]+\}/g) ?? []
        expect(actual, leaf.path).toEqual(expected)
      }
    })
  }

  it('has balanced **strong** and `code` markup in every string', () => {
    for (const [name, content] of Object.entries({ en, ...translations })) {
      for (const leaf of leaves(content)) {
        const bold = leaf.value.match(/\*\*/g)?.length ?? 0
        const ticks = leaf.value.match(/`/g)?.length ?? 0
        expect(bold % 2, `${name}${leaf.path} **`).toBe(0)
        expect(ticks % 2, `${name}${leaf.path} \``).toBe(0)
      }
    }
  })

  it('describes every referenced work and every release', () => {
    for (const content of [en, pt, zh]) {
      expect(Object.keys(content.references.items).sort()).toEqual(REFERENCES.map((r) => r.id).sort())
      expect(Object.keys(content.releases.items).sort()).toEqual(RELEASES.map((r) => r.version).sort())
    }
  })

  it('declares a valid html lang per language', () => {
    expect([en.meta.htmlLang, pt.meta.htmlLang, zh.meta.htmlLang]).toEqual(['en', 'pt-BR', 'zh-Hans'])
  })
})

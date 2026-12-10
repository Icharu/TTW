import { describe, expect, it } from 'vitest'
import { langFromCountry, langFromLocale, parseLang, resolveLanguage } from './resolve'

describe('langFromCountry', () => {
  it('maps Portuguese-speaking countries to pt', () => {
    for (const cc of ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL']) expect(langFromCountry(cc)).toBe('pt')
  })

  it('maps Chinese-speaking regions to zh', () => {
    for (const cc of ['CN', 'TW', 'HK', 'MO']) expect(langFromCountry(cc)).toBe('zh')
  })

  it('is case-insensitive and trims', () => {
    expect(langFromCountry(' br ')).toBe('pt')
    expect(langFromCountry('cn')).toBe('zh')
  })

  it('returns null for other or missing countries, so the browser language can decide', () => {
    expect(langFromCountry('US')).toBeNull()
    expect(langFromCountry('FR')).toBeNull()
    expect(langFromCountry('')).toBeNull()
    expect(langFromCountry(null)).toBeNull()
    expect(langFromCountry(undefined)).toBeNull()
  })
})

describe('langFromLocale', () => {
  it('reads the primary subtag of a BCP 47 tag', () => {
    expect(langFromLocale('pt-BR')).toBe('pt')
    expect(langFromLocale('pt')).toBe('pt')
    expect(langFromLocale('zh-CN')).toBe('zh')
    expect(langFromLocale('zh-Hant-TW')).toBe('zh')
    expect(langFromLocale('en-GB')).toBe('en')
    expect(langFromLocale('EN')).toBe('en')
    expect(langFromLocale('pt_BR')).toBe('pt')
  })

  it('returns null for unsupported languages', () => {
    expect(langFromLocale('fr-FR')).toBeNull()
    expect(langFromLocale('')).toBeNull()
  })
})

describe('parseLang', () => {
  it('accepts the three site codes and full locale tags', () => {
    expect(parseLang('en')).toBe('en')
    expect(parseLang('pt')).toBe('pt')
    expect(parseLang('zh')).toBe('zh')
    expect(parseLang('pt-BR')).toBe('pt')
    expect(parseLang('zh-Hans')).toBe('zh')
  })

  it('rejects anything else', () => {
    expect(parseLang('xx')).toBeNull()
    expect(parseLang(null)).toBeNull()
    expect(parseLang(undefined)).toBeNull()
  })
})

describe('resolveLanguage', () => {
  it('uses the location first when it points to pt or zh (a visitor in Brazil gets Portuguese)', () => {
    expect(resolveLanguage({ country: 'BR', browser: ['en-US'] })).toEqual({ lang: 'pt', source: 'location' })
    expect(resolveLanguage({ country: 'CN', browser: ['en-US'] })).toEqual({ lang: 'zh', source: 'location' })
  })

  it('falls back to the browser language when the location does not decide', () => {
    expect(resolveLanguage({ country: 'US', browser: ['pt-BR', 'en'] })).toEqual({ lang: 'pt', source: 'browser' })
    expect(resolveLanguage({ country: null, browser: ['fr-FR', 'zh-CN'] })).toEqual({ lang: 'zh', source: 'browser' })
    expect(resolveLanguage({ country: 'DE', browser: ['en-GB'] })).toEqual({ lang: 'en', source: 'browser' })
  })

  it('defaults to English when nothing matches', () => {
    expect(resolveLanguage({ country: 'FR', browser: ['fr-FR'] })).toEqual({ lang: 'en', source: 'default' })
    expect(resolveLanguage({})).toEqual({ lang: 'en', source: 'default' })
  })

  it('lets a choice the visitor saved override the location', () => {
    expect(resolveLanguage({ stored: 'en', country: 'BR', browser: ['pt-BR'] })).toEqual({ lang: 'en', source: 'saved' })
  })

  it('lets an explicit ?lang= link override everything', () => {
    expect(resolveLanguage({ explicit: 'zh', stored: 'en', country: 'BR' })).toEqual({ lang: 'zh', source: 'url' })
  })

  it('ignores invalid explicit or stored values', () => {
    expect(resolveLanguage({ explicit: 'xx', stored: 'yy', country: 'BR' })).toEqual({ lang: 'pt', source: 'location' })
  })
})

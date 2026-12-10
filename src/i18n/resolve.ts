export type Lang = 'en' | 'pt' | 'zh'

/** Why the current language was picked; shown to the visitor in the footer. */
export type LangSource = 'url' | 'saved' | 'location' | 'browser' | 'default'

export const LANGS: readonly Lang[] = ['en', 'pt', 'zh']

const COUNTRY_LANG: Readonly<Record<string, Lang>> = {
  // Lusophone countries
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
  // Chinese-speaking regions (the site ships Simplified Chinese)
  CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
}

/** Country (ISO 3166-1 alpha-2) → language, only where the location alone should decide. */
export function langFromCountry(country: string | null | undefined): Lang | null {
  if (!country) return null
  return COUNTRY_LANG[country.trim().toUpperCase()] ?? null
}

/** BCP 47 tag ("pt-BR", "zh-Hant-TW", "en") → site language, by primary subtag. */
export function langFromLocale(tag: string): Lang | null {
  const primary = tag.trim().toLowerCase().split(/[-_]/)[0]
  return primary === 'en' || primary === 'pt' || primary === 'zh' ? primary : null
}

/** Accepts the site codes ("pt") and full tags ("pt-BR") from a URL or storage. */
export function parseLang(value: string | null | undefined): Lang | null {
  return value ? langFromLocale(value) : null
}

export interface LangSignals {
  /** ?lang= in the URL — a link someone shared on purpose. */
  explicit?: string | null
  /** The visitor's own earlier choice from the language switcher. */
  stored?: string | null
  /** Country from Vercel's edge (x-vercel-ip-country). */
  country?: string | null
  /** navigator.languages */
  browser?: readonly string[]
}

/**
 * Order: shared link → visitor's choice → location (pt/zh countries) → browser language → English.
 * Location wins over the browser so that, for example, a visitor in Brazil gets Portuguese.
 */
export function resolveLanguage(signals: LangSignals): { lang: Lang; source: LangSource } {
  const explicit = parseLang(signals.explicit)
  if (explicit) return { lang: explicit, source: 'url' }

  const stored = parseLang(signals.stored)
  if (stored) return { lang: stored, source: 'saved' }

  const located = langFromCountry(signals.country)
  if (located) return { lang: located, source: 'location' }

  for (const tag of signals.browser ?? []) {
    const fromBrowser = langFromLocale(tag)
    if (fromBrowser) return { lang: fromBrowser, source: 'browser' }
  }

  return { lang: 'en', source: 'default' }
}

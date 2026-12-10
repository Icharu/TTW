import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, type Content } from './content/en'
import { pt } from './content/pt'
import { zh } from './content/zh'
import { parseLang, resolveLanguage, type Lang, type LangSource } from './resolve'

const CONTENT: Record<Lang, Content> = { en, pt, zh }

export const LANG_META: Record<Lang, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  pt: { short: 'PT', name: 'Português (Brasil)' },
  zh: { short: '中文', name: '简体中文' },
}

const LANG_KEY = 'ttw.lang'
const COUNTRY_KEY = 'ttw.country'
const GEO_TIMEOUT_MS = 3000

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* private mode or blocked storage: the choice just won't persist */
  }
}

function browserLanguages(): readonly string[] {
  if (typeof navigator === 'undefined') return []
  return navigator.languages?.length ? navigator.languages : [navigator.language]
}

interface State {
  lang: Lang
  source: LangSource
  country: string | null
}

function initialState(): State {
  const country = read(COUNTRY_KEY)
  const explicit = new URLSearchParams(window.location.search).get('lang')
  return { ...resolveLanguage({ explicit, stored: read(LANG_KEY), country, browser: browserLanguages() }), country }
}

interface LanguageContextValue extends State {
  t: Content
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initialState)

  // Ask Vercel's edge for the visitor's country, unless the visitor (or a shared link) already chose.
  useEffect(() => {
    if (state.source === 'url' || state.source === 'saved') return
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), GEO_TIMEOUT_MS)

    fetch('/api/geo', { signal: controller.signal, headers: { accept: 'application/json' } })
      .then((res) => (res.ok && res.headers.get('content-type')?.includes('json') ? res.json() : null))
      .then((data: unknown) => {
        const raw = (data as { country?: unknown } | null)?.country
        const country = typeof raw === 'string' && /^[A-Z]{2}$/.test(raw) ? raw : null
        if (!country) return
        write(COUNTRY_KEY, country)
        setState((prev) =>
          prev.source === 'url' || prev.source === 'saved'
            ? { ...prev, country }
            : { ...resolveLanguage({ country, browser: browserLanguages() }), country },
        )
      })
      .catch(() => {
        /* offline, blocked, or not on Vercel: keep the browser-language guess */
      })
      .finally(() => window.clearTimeout(timer))

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
    // Runs once on load; later changes come from the visitor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const t = CONTENT[state.lang]

  useEffect(() => {
    const root = document.documentElement
    root.lang = t.meta.htmlLang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [t])

  const setLang = useCallback((lang: Lang) => {
    write(LANG_KEY, lang)
    const url = new URL(window.location.href)
    if (parseLang(url.searchParams.get('lang'))) {
      url.searchParams.set('lang', lang)
      window.history.replaceState(window.history.state, '', url)
    }
    setState((prev) => ({ ...prev, lang, source: 'saved' }))
  }, [])

  const value = useMemo(() => ({ ...state, t, setLang }), [state, t, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}

import { useEffect, type JSX } from 'react'
import { Header, type NavKey } from './components/Header'
import { useLang } from './i18n/LanguageProvider'
import { useReveal } from './lib/hooks'
import { Cost, HowItWorks, Install, YourData } from './sections/Method'
import { Footer } from './sections/Footer'
import { Hero, Positioning, Tale, WhatItIs, Why } from './sections/Intro'
import { Contribute, Governance, Iso, License, MediaKit } from './sections/Project'
import { Cite, References, Releases } from './sections/Scholarship'

/** Page order. Each id is both the anchor and the key in `t.nav`. */
const SECTIONS = [
  ['tale', Tale],
  ['what', WhatItIs],
  ['why', Why],
  ['positioning', Positioning],
  ['how', HowItWorks],
  ['cost', Cost],
  ['install', Install],
  ['data', YourData],
  ['references', References],
  ['cite', Cite],
  ['releases', Releases],
  ['license', License],
  ['governance', Governance],
  ['contribute', Contribute],
  ['iso', Iso],
  ['media', MediaKit],
] as const satisfies readonly (readonly [NavKey, (props: { index: number }) => JSX.Element])[]

const ALL_IDS: readonly NavKey[] = SECTIONS.map(([id]) => id)
const PRIMARY: readonly NavKey[] = ['how', 'positioning', 'references', 'cite', 'license', 'governance']

/** The page renders client-side, so a #section in the URL has no target on load; scroll once it exists. */
function useInitialHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [])
}

export default function App() {
  const { lang } = useLang()
  useReveal([lang])
  useInitialHashScroll()

  return (
    <>
      <Header primary={PRIMARY} all={ALL_IDS} />
      <main id="main" tabIndex={-1}>
        <Hero />
        {SECTIONS.map(([id, Component], i) => (
          <Component key={id} index={i + 1} />
        ))}
      </main>
      <Footer />
    </>
  )
}

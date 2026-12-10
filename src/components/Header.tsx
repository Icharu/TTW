import { useEffect, useRef, useState } from 'react'
import { REPO } from '../data/project'
import { useLang } from '../i18n/LanguageProvider'
import type { Content } from '../i18n/content/en'
import { useActiveSection, useScrolled } from '../lib/hooks'
import { GithubIcon, MenuIcon, CrossIcon } from './icons'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Stamp } from './Stamp'

export type NavKey = keyof Content['nav']

export function Header({ primary, all }: { primary: readonly NavKey[]; all: readonly NavKey[] }) {
  const { t } = useLang()
  const scrolled = useScrolled()
  const active = useActiveSection(all)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node
      if (!panel.current?.contains(target) && !menuButton.current?.contains(target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header className="site-header" data-scrolled={scrolled || open}>
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="The Traveler’s Watch">
          <Stamp size="sm" className="brand__stamp" eager />
          <span className="brand__name">The Traveler’s Watch</span>
        </a>

        <nav className="nav-primary" aria-label="Primary">
          <ul>
            {primary.map((key) => (
              <li key={key}>
                <a href={`#${key}`} aria-current={active === key ? 'location' : undefined}>
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSwitcher />
          <a className="icon-btn" href={REPO} target="_blank" rel="noopener noreferrer" aria-label={t.ui.github}>
            <GithubIcon size={19} />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.ui.close : t.ui.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-btn__icons" data-open={open}>
              <MenuIcon size={20} className="menu-btn__icon menu-btn__icon--open" />
              <CrossIcon size={20} className="menu-btn__icon menu-btn__icon--close" />
            </span>
          </button>
        </div>
      </div>

      <div id="site-menu" ref={panel} className="site-menu" data-open={open} hidden={!open}>
        <nav className="container" aria-label={t.ui.menu}>
          <ol className="site-menu__list">
            {all.map((key, i) => (
              <li key={key}>
                <a href={`#${key}`} onClick={() => setOpen(false)} aria-current={active === key ? 'location' : undefined}>
                  <span className="site-menu__num">{String(i + 1).padStart(2, '0')}</span>
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  )
}

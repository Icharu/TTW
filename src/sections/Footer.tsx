import { CONCEPT_DOI, DOCS, REPO, SITE_REPO, doiUrl } from '../data/project'
import { LANG_META, useLang } from '../i18n/LanguageProvider'
import { LANGS } from '../i18n/resolve'
import { Stamp } from '../components/Stamp'
import { GlobeIcon } from '../components/icons'

function countryName(code: string, locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
}

export function Footer() {
  const { t, lang, source, country, setLang } = useLang()
  const status = t.langStatus[source].replace('{country}', country ? countryName(country, t.meta.htmlLang) : '—')

  const columns = [
    {
      title: t.footer.project,
      links: [
        { label: 'GitHub', href: REPO },
        { label: t.hero.ctaQuickstart, href: t.links.quickstart },
        { label: 'README', href: t.links.readme },
        { label: 'Changelog', href: DOCS.changelog },
        { label: 'SECURITY.md', href: DOCS.security },
      ],
    },
    {
      title: t.footer.cite,
      links: [
        { label: `DOI ${CONCEPT_DOI}`, href: doiUrl(CONCEPT_DOI) },
        { label: 'CITATION.cff', href: DOCS.citation },
        { label: 'BibTeX', href: '#bibtex' },
        { label: 'docs/methods.md', href: DOCS.methods },
      ],
    },
    {
      title: t.footer.site,
      links: [{ label: t.footer.siteSource, href: SITE_REPO }],
    },
  ]

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Stamp size="md" />
            <div>
              <p className="site-footer__name">The Traveler’s Watch</p>
              <p className="muted small">{t.footer.tagline}</p>
            </div>
          </div>
          <nav className="site-footer__cols" aria-label={t.footer.project}>
            {columns.map((col) => (
              <div key={col.title}>
                <p className="site-footer__col-title">{col.title}</p>
                <ul>
                  {col.links.map((l) => {
                    const external = l.href.startsWith('http')
                    return (
                      <li key={l.label}>
                        <a href={l.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                          {l.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
                {col.title === t.footer.site && <p className="small muted site-footer__privacy">{t.footer.privacy}</p>}
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__lang">
          <GlobeIcon size={16} />
          <span>{status}</span>
          <span className="site-footer__lang-links">
            {t.langStatus.change}:
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                className="link-btn"
                aria-pressed={lang === code}
                onClick={() => {
                  setLang(code)
                  window.scrollTo({ top: 0 })
                }}
              >
                {LANG_META[code].name}
              </button>
            ))}
          </span>
        </div>

        {t.meta.machineNote && <p className="small muted">{t.meta.machineNote}</p>}

        <div className="site-footer__bottom">
          <p className="small muted">{t.footer.rights}</p>
          <a className="small" href="#top">
            ↑ {t.ui.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}

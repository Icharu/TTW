import type { CSSProperties } from 'react'
import {
  APA,
  APA_TEXT,
  AUTHOR,
  BIBTEX,
  CONCEPT_DOI,
  DOCS,
  KEYWORDS,
  LICENSE_URL,
  RELEASES,
  REPO,
  doiUrl,
} from '../data/project'
import { LIMITS_REF, REFERENCES, REF_GROUPS } from '../data/references'
import { useLang } from '../i18n/LanguageProvider'
import { CopyButton } from '../components/CopyButton'
import { Rich } from '../components/Rich'
import { Section } from '../components/Section'
import { ArrowUpRightIcon } from '../components/icons'

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

export function References({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.references
  return (
    <Section id="references" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      {REF_GROUPS.map((group, g) => (
        <div className="ref-group" key={group}>
          <h3 className="ref-group__title reveal">
            <span className="ref-group__num" aria-hidden>
              §{g + 1}
            </span>
            {s.groups[group]}
          </h3>
          <ol className="refs">
            {REFERENCES.filter((r) => r.group === group).map((ref, i) => {
              const text = s.items[ref.id]
              return (
                <li className="ref reveal" key={ref.id} style={stagger(i)}>
                  <div className="ref__cite">
                    <p className="ref__meta">
                      {ref.authors && <span>{ref.authors}</span>}
                      {ref.year && <span className="ref__year">({ref.year})</span>}
                    </p>
                    <p className="ref__title" lang="en">
                      {ref.title}
                    </p>
                    {ref.venue && <p className="ref__venue">{ref.venue}</p>}
                    <ul className="ref__links">
                      {ref.links.map((l) => (
                        <li key={l.href}>
                          <a className="chip chip--link chip--mono" href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.label}
                            <ArrowUpRightIcon size={13} />
                            <span className="sr-only"> {t.ui.newTab}</span>
                          </a>
                        </li>
                      ))}
                      {ref.read && (
                        <li>
                          <span className={`chip chip--read chip--read-${ref.read}`}>
                            {ref.read === 'full' ? s.readFull : s.readSummary}
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>
                  <dl className="ref__body">
                    <div>
                      <dt>{s.findingLabel}</dt>
                      <dd>
                        <Rich text={text.finding} />
                      </dd>
                    </div>
                    <div>
                      <dt>{s.consequenceLabel}</dt>
                      <dd>
                        <Rich text={text.consequence} />
                      </dd>
                    </div>
                  </dl>
                </li>
              )
            })}
          </ol>
        </div>
      ))}
      <aside className="limits-note reveal">
        <h3 className="h3">{s.limitsTitle}</h3>
        <p>
          <Rich text={s.limits} vars={{ ref: `[${LIMITS_REF.label}](${LIMITS_REF.href})` }} />
        </p>
      </aside>
    </Section>
  )
}

export function Cite({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.cite
  return (
    <Section id="cite" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} tone="deep">
      <div className="cite">
        <div className="doi-card reveal">
          <p className="doi-card__label">{s.conceptLabel}</p>
          <a className="doi-card__doi" href={doiUrl(CONCEPT_DOI)} target="_blank" rel="noopener noreferrer">
            <span className="doi-card__prefix">DOI</span>
            <span className="doi-card__value">{CONCEPT_DOI}</span>
            <ArrowUpRightIcon size={18} />
          </a>
          <p className="doi-card__note">{s.conceptNote}</p>
          <div className="doi-card__zenodo">
            <p className="doi-card__zenodo-title">{s.zenodo}</p>
            <p className="small">{s.zenodoNote}</p>
          </div>
          <CopyButton text={doiUrl(CONCEPT_DOI)} label="DOI" />
        </div>

        <div className="cite__formats">
          <div className="cite-block reveal" style={stagger(1)}>
            <div className="cite-block__bar">
              <span className="cite-block__label">{s.apaLabel}</span>
              <CopyButton text={APA_TEXT} label={s.apaLabel} />
            </div>
            <p className="cite-block__apa" lang="en">
              {APA.before}
              <em>{APA.title}</em>
              {APA.after}
              <a href={APA.url} target="_blank" rel="noopener noreferrer">
                {APA.url}
              </a>
            </p>
          </div>
          <div className="cite-block reveal" id="bibtex" style={stagger(2)}>
            <div className="cite-block__bar">
              <span className="cite-block__label">{s.bibtexLabel}</span>
              <CopyButton text={BIBTEX} label={s.bibtexLabel} />
            </div>
            <pre className="cite-block__bibtex" tabIndex={0}>
              <code>{BIBTEX}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="split split--wide">
        <div className="subsection reveal">
          <h3 className="h3">{s.versionsTitle}</h3>
          <table className="doi-table">
            <thead>
              <tr>
                <th scope="col">{s.colVersion}</th>
                <th scope="col">{s.colDate}</th>
                <th scope="col">{s.colDoi}</th>
              </tr>
            </thead>
            <tbody>
              {RELEASES.map((r) => (
                <tr key={r.version}>
                  <td>
                    <span className="mono">v{r.version}</span>
                  </td>
                  <td className="tabular">{r.date}</td>
                  <td>
                    {r.doi ? (
                      <a className="mono" href={doiUrl(r.doi)} target="_blank" rel="noopener noreferrer">
                        {r.doi}
                      </a>
                    ) : (
                      <span className="muted small">
                        → {s.allVersions}{' '}
                        <a className="mono" href={doiUrl(CONCEPT_DOI)} target="_blank" rel="noopener noreferrer">
                          {CONCEPT_DOI}
                        </a>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="subsection reveal" style={stagger(1)}>
          <h3 className="h3">{s.metadataTitle}</h3>
          <dl className="meta-list">
            <div>
              <dt>{s.metaType}</dt>
              <dd>{s.metaTypeValue}</dd>
            </div>
            <div>
              <dt>{s.metaAuthor}</dt>
              <dd>{AUTHOR}</dd>
            </div>
            <div>
              <dt>{s.metaLicense}</dt>
              <dd>
                <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
                  CC BY-NC 4.0
                </a>
              </dd>
            </div>
            <div>
              <dt>{s.metaRepo}</dt>
              <dd>
                <a className="mono" href={REPO} target="_blank" rel="noopener noreferrer">
                  github.com/Icharu/travelerswatch
                </a>
              </dd>
            </div>
            <div>
              <dt>{s.metaKeywords}</dt>
              <dd>
                <ul className="chips chips--tight">
                  {KEYWORDS.map((k) => (
                    <li key={k}>
                      <span className="chip chip--mono">{k}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>CFF · Zenodo</dt>
              <dd className="inline-links">
                <a href={DOCS.citation} target="_blank" rel="noopener noreferrer">
                  CITATION.cff
                </a>
                <a href={DOCS.zenodoJson} target="_blank" rel="noopener noreferrer">
                  .zenodo.json
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  )
}

export function Releases({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.releases
  return (
    <Section id="releases" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      <ol className="timeline">
        {RELEASES.map((r, i) => (
          <li className="timeline__item reveal" key={r.version} style={stagger(i)}>
            <span className="timeline__marker" aria-hidden />
            <div className="timeline__head">
              <span className="timeline__version">v{r.version}</span>
              <time className="timeline__date tabular" dateTime={r.date}>
                {r.date}
              </time>
              <span className="chip">
                {s.licenseLabel}: {r.license}
              </span>
            </div>
            <p>
              <Rich text={s.items[r.version]} />
            </p>
            <p className="timeline__links small">
              {r.version.startsWith('1.2') && (
                <a href={DOCS.release(r.version)} target="_blank" rel="noopener noreferrer">
                  {s.notes}
                </a>
              )}
              <a href={r.doi ? doiUrl(r.doi) : doiUrl(CONCEPT_DOI)} target="_blank" rel="noopener noreferrer" className="mono">
                DOI
              </a>
            </p>
          </li>
        ))}
      </ol>
      <p className="reveal">
        <a className="text-link" href={DOCS.changelog} target="_blank" rel="noopener noreferrer">
          {s.changelog}
          <ArrowUpRightIcon size={15} />
        </a>
      </p>
    </Section>
  )
}

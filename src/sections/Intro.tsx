import type { CSSProperties } from 'react'
import { CONCEPT_DOI, DOCS, LICENSE_URL, REPO, VERSION, doiUrl, blob } from '../data/project'
import { useLang } from '../i18n/LanguageProvider'
import { Rich } from '../components/Rich'
import { Section } from '../components/Section'
import { Stamp } from '../components/Stamp'
import { ArrowRightIcon, CheckIcon, CrossIcon, GithubIcon } from '../components/icons'

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  const { t } = useLang()
  const h = t.hero
  const badges = [
    { label: h.badges.version, value: `v${VERSION}`, href: blob('CHANGELOG.md') },
    { label: h.badges.license, value: 'CC BY-NC 4.0', href: LICENSE_URL },
    { label: h.badges.doi, value: CONCEPT_DOI, href: doiUrl(CONCEPT_DOI) },
    { label: h.badges.format, value: 'Agent Skills', href: DOCS.agentSkills },
    { label: h.badges.hitl, value: 'ADR 0004', href: DOCS.adr(4) },
  ]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="kicker hero-in" style={stagger(0)}>
            {h.kicker}
          </p>
          <h1 id="hero-title" className="display hero-in" style={stagger(1)}>
            The Traveler’s Watch
            {h.localName && <span className="display__local">{h.localName}</span>}
          </h1>
          <span className="banner-rule hero-in" style={stagger(2)} aria-hidden />
          <p className="hero__subtitle hero-in" style={stagger(3)}>
            {h.subtitle}
          </p>
          <p className="hero__lead hero-in" style={stagger(4)}>
            <Rich text={h.lead} />
          </p>
          <p className="hero__body hero-in" style={stagger(5)}>
            <Rich text={h.body} /> <span className="muted">
              <Rich text={h.honesty} />
            </span>
          </p>
          <div className="cta-row hero-in" style={stagger(6)}>
            <a className="btn btn--primary" href={t.links.quickstart} target="_blank" rel="noopener noreferrer">
              {h.ctaQuickstart}
              <ArrowRightIcon size={17} className="btn__arrow" />
            </a>
            <a className="btn btn--secondary" href={REPO} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={17} />
              {h.ctaGithub}
            </a>
            <a className="btn btn--ghost" href="#cite">
              {h.ctaCite}
            </a>
          </div>
          <ul className="badges hero-in" style={stagger(7)}>
            {badges.map((b) => (
              <li key={b.label}>
                <a className="badge" href={b.href} target="_blank" rel="noopener noreferrer">
                  <span className="badge__label">{b.label}</span>
                  <span className="badge__value">{b.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__art">
          <Stamp size="lg" alt={h.stampAlt} className="hero__stamp" eager />
        </div>
      </div>
    </section>
  )
}

export function Tale({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.tale
  return (
    <Section id="tale" index={index} eyebrow={s.eyebrow} title={s.title} tone="tint">
      <div className="tale">
        <figure className="tale__story reveal">
          <p className="tale__tagline">{s.tagline}</p>
          <blockquote className="tale__quote">
            {s.paragraphs.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </blockquote>
          <figcaption>
            <a className="text-link" href={t.links.tale} target="_blank" rel="noopener noreferrer">
              {s.readFull}
              <ArrowRightIcon size={15} />
            </a>
          </figcaption>
        </figure>

        <div className="tale__map reveal" style={stagger(1)}>
          <h3 className="h3">{s.mapTitle}</h3>
          <table className="map-table">
            <thead>
              <tr>
                <th scope="col">{s.colTale}</th>
                <th scope="col">{s.colSkill}</th>
              </tr>
            </thead>
            <tbody>
              {s.rows.map(([tale, skill], i) => (
                <tr key={i}>
                  <td data-label={s.colTale}>{tale}</td>
                  <td data-label={s.colSkill}>
                    <Rich text={skill ?? ''} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="tale__closing">
            <Rich text={s.closing} />
          </p>
          <p className="fineprint">
            <Rich text={s.isaiah} />
          </p>
        </div>
      </div>
    </Section>
  )
}

export function WhatItIs({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.what
  return (
    <Section id="what" index={index} eyebrow={s.eyebrow} title={s.title}>
      <div className="isnot" role="table" aria-label={s.title}>
        <div className="isnot__head" role="row">
          <span role="columnheader" className="isnot__col isnot__col--is">
            <CheckIcon size={16} />
            {s.isLabel}
          </span>
          <span role="columnheader" className="isnot__col isnot__col--not">
            <CrossIcon size={16} />
            {s.isNotLabel}
          </span>
        </div>
        {s.rows.map((row, i) => (
          <div className="isnot__row reveal" role="row" key={i} style={stagger(i)}>
            <div role="cell" className="isnot__cell isnot__cell--is">
              <span className="isnot__mobile-label">
                <CheckIcon size={14} />
                {s.isLabel}
              </span>
              <Rich text={row.is} />
            </div>
            <div role="cell" className="isnot__cell isnot__cell--not">
              <span className="isnot__mobile-label">
                <CrossIcon size={14} />
                {s.isNotLabel}
              </span>
              <Rich text={row.isNot} />
            </div>
          </div>
        ))}
      </div>
      <p className="callout reveal">
        <Rich text={s.note} />
      </p>
    </Section>
  )
}

export function Why({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.why
  return (
    <Section id="why" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} tone="tint">
      <ol className="limits">
        {s.rows.map((row, i) => (
          <li className="limit-card reveal" key={i} style={stagger(i)}>
            <span className="limit-card__num" aria-hidden>
              {i + 1}
            </span>
            <div className="limit-card__part">
              <p className="label">{s.colLimit}</p>
              <p>
                <Rich text={row.limit} />
              </p>
            </div>
            <div className="limit-card__part limit-card__part--response">
              <p className="label">{s.colResponse}</p>
              <p>
                <Rich text={row.response} />
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="fineprint reveal">
        <Rich text={s.sourceNote} />
      </p>
      <aside className="premise reveal">
        <p className="premise__label">
          <strong>{s.premiseLabel}</strong> <span className="muted">{s.premiseQualifier}</span>
        </p>
        <p>
          <Rich text={s.premise} />
        </p>
      </aside>
    </Section>
  )
}

export function Positioning({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.positioning
  const [chat, ttw, agent] = s.columns
  return (
    <Section id="positioning" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      <div className="compare reveal">
        <table className="compare__table">
          <thead>
            <tr>
              <td />
              <th scope="col">{chat}</th>
              <th scope="col" className="is-featured">
                <Stamp size="sm" className="compare__stamp" />
                {ttw}
              </th>
              <th scope="col">{agent}</th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td data-label={chat}>
                  <Rich text={row.chat} />
                </td>
                <td data-label={ttw} className="is-featured">
                  <Rich text={row.ttw} />
                </td>
                <td data-label={agent}>
                  <Rich text={row.agent} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="principle reveal">
        <p className="principle__label">{s.principleLabel}</p>
        <p>
          <Rich text={s.principle} />
        </p>
      </aside>
    </Section>
  )
}

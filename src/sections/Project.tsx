import type { CSSProperties } from 'react'
import { DOCS, LICENSE_LEGALCODE } from '../data/project'
import { useLang } from '../i18n/LanguageProvider'
import { Rich } from '../components/Rich'
import { Section } from '../components/Section'
import { ArrowUpRightIcon, CheckIcon, CrossIcon, DownloadIcon, ShieldIcon } from '../components/icons'
import bannerLight from '../assets/banner.png'
import bannerDark from '../assets/banner-dark.png'
import socialPreview from '../assets/social-preview.png'
import pluginIcon from '../assets/icon.png'

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

export function License({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.license
  return (
    <Section id="license" index={index} eyebrow={s.eyebrow} title={s.title}>
      <p className="lede reveal">
        <Rich text={s.summary} />
      </p>
      <div className="terms">
        <div className="terms__card terms__card--may reveal">
          <h3 className="terms__title">{s.youMay}</h3>
          <ul>
            {s.may.map((m) => (
              <li key={m}>
                <CheckIcon size={16} />
                <span>
                  <Rich text={m} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="terms__card reveal" style={stagger(1)}>
          <h3 className="terms__title">{s.youMust}</h3>
          <ul>
            {s.must.map((m) => (
              <li key={m}>
                <span className="terms__bullet" aria-hidden />
                <span>
                  <Rich text={m} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="subsection">
        <h3 className="h3 reveal">{s.prohibitedTitle}</h3>
        <div className="prohibited">
          <div className="prohibited__col reveal">
            <p className="prohibited__label">{s.byLicense}</p>
            <ul className="xlist">
              {s.licenseItems.map((item) => (
                <li key={item}>
                  <CrossIcon size={15} />
                  <span>
                    <Rich text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="prohibited__col reveal" style={stagger(1)}>
            <p className="prohibited__label">
              {s.byPolicy} <span className="muted small">{s.byPolicyNote}</span>
            </p>
            <ul className="xlist">
              {s.policyItems.map((item) => (
                <li key={item}>
                  <CrossIcon size={15} />
                  <span>
                    <Rich text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="license-notes reveal">
        <p>
          <Rich text={s.earlier} />
        </p>
        <p>
          <Rich text={s.commercial} /> <span className="muted">{s.taleNote}</span>
        </p>
        <p className="link-row">
          <a className="text-link" href={DOCS.license} target="_blank" rel="noopener noreferrer">
            {s.readLicense}
            <ArrowUpRightIcon size={15} />
          </a>
          <a className="text-link" href={LICENSE_LEGALCODE} target="_blank" rel="noopener noreferrer">
            creativecommons.org
            <ArrowUpRightIcon size={15} />
          </a>
        </p>
      </div>
    </Section>
  )
}

export function Governance({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.governance
  return (
    <Section id="governance" index={index} eyebrow={s.eyebrow} title={s.title} tone="tint">
      <dl className="glance reveal">
        {s.glance.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>
              <Rich text={g.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="subsection">
        <h3 className="h3 reveal">{s.soloTitle}</h3>
        <div className="duo">
          <p className="duo__card reveal">
            <Rich text={s.soloMaintained} />
          </p>
          <p className="duo__card reveal" style={stagger(1)}>
            <Rich text={s.soloDriven} />
          </p>
        </div>
        <p className="callout reveal">{s.mirror}</p>
      </div>

      <div className="split split--wide">
        <div className="subsection reveal">
          <h3 className="h3">{s.decisionsTitle}</h3>
          <table className="plain-table">
            <thead>
              <tr>
                <th scope="col">{s.colDecision}</th>
                <th scope="col">{s.colHow}</th>
              </tr>
            </thead>
            <tbody>
              {s.decisions.map((d) => (
                <tr key={d.what}>
                  <td data-label={s.colDecision}>{d.what}</td>
                  <td data-label={s.colHow}>
                    <Rich text={d.how} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="subsection reveal" style={stagger(1)}>
          <h3 className="h3">{s.rulesTitle}</h3>
          <p className="muted small">{s.rulesIntro}</p>
          <ol className="rules">
            {s.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="split split--wide">
        <div className="subsection reveal">
          <h3 className="h3">{s.aiTitle}</h3>
          <ul className="dash-list">
            {s.ai.map((a) => (
              <li key={a}>
                <Rich text={a} />
              </li>
            ))}
          </ul>
        </div>
        <div className="subsection reveal" style={stagger(1)}>
          <h3 className="h3">{s.originTitle}</h3>
          <p>
            <Rich text={s.origin} />
          </p>
          <h3 className="h3 h3--spaced">{s.continuityTitle}</h3>
          <p>
            <Rich text={s.continuity} />
          </p>
          <p>
            <a className="text-link" href={DOCS.governance} target="_blank" rel="noopener noreferrer">
              {s.readFull}
              <ArrowUpRightIcon size={15} />
            </a>
          </p>
        </div>
      </div>
    </Section>
  )
}

export function Contribute({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.contribute
  return (
    <Section id="contribute" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      <ul className="ways">
        {s.ways.map((w, i) => (
          <li className="way reveal" key={w.what} style={stagger(i)}>
            <p className="way__what">
              <Rich text={w.what} />
            </p>
            <p className="way__where small">
              <span className="muted">{s.colWhere}:</span> <Rich text={w.where} />
            </p>
          </li>
        ))}
      </ul>
      <div className="split split--wide">
        <div className="subsection reveal">
          <h3 className="h3">{s.prTitle}</h3>
          <ol className="steps">
            {s.pr.map((p) => (
              <li key={p}>
                <Rich text={p} />
              </li>
            ))}
          </ol>
          <p className="muted small">{s.agreement}</p>
          <p>
            <a className="btn btn--secondary" href={t.links.contributing} target="_blank" rel="noopener noreferrer">
              {s.cta}
              <ArrowUpRightIcon size={16} />
            </a>
          </p>
        </div>
        <aside className="security reveal" style={stagger(1)}>
          <ShieldIcon size={26} className="security__icon" />
          <h3 className="h3">{s.securityTitle}</h3>
          <p>
            <Rich text={s.security} />
          </p>
        </aside>
      </div>
    </Section>
  )
}

export function Iso({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.iso
  return (
    <Section id="iso" index={index} eyebrow={s.eyebrow} title={s.title} tone="tint">
      <div className="iso reveal">
        <p className="iso__body">
          <Rich text={s.body} />
        </p>
        <div className="iso__cols">
          <div>
            <p className="label">{s.supports}</p>
            <ul className="chips">
              {s.supportsItems.map((x) => (
                <li key={x}>
                  <span className="chip chip--ok">
                    <CheckIcon size={13} />
                    {x}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">{s.notCovered}</p>
            <ul className="chips">
              {s.notCoveredItems.map((x) => (
                <li key={x}>
                  <span className="chip chip--no">
                    <CrossIcon size={13} />
                    {x}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="small">
          <Rich text={s.link} />
        </p>
      </div>
    </Section>
  )
}

export function MediaKit({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.media
  const items = [
    { key: 'icon', src: pluginIcon, file: 'travelerswatch-icon.png', w: 512, h: 512, tone: 'paper' },
    { key: 'banner', src: bannerLight, file: 'travelerswatch-banner.png', w: 1640, h: 520, tone: 'paper' },
    { key: 'bannerDark', src: bannerDark, file: 'travelerswatch-banner-dark.png', w: 1640, h: 520, tone: 'night' },
    { key: 'social', src: socialPreview, file: 'travelerswatch-social-preview.png', w: 1280, h: 640, tone: 'paper' },
  ] as const

  return (
    <Section id="media" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      <ul className="media">
        {items.map((item, i) => {
          const meta = s.items[item.key]
          return (
            <li className={`media__item media__item--${item.key} reveal`} key={item.key} style={stagger(i)}>
              <div className={`media__frame media__frame--${item.tone}`}>
                <img src={item.src} width={item.w} height={item.h} alt={meta.name} loading="lazy" decoding="async" />
              </div>
              <div className="media__meta">
                <div>
                  <p className="media__name">{meta.name}</p>
                  <p className="media__desc small muted">{meta.desc}</p>
                </div>
                <a className="icon-btn icon-btn--bordered" href={item.src} download={item.file} aria-label={`${t.ui.download}: ${meta.name}`}>
                  <DownloadIcon size={17} />
                </a>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

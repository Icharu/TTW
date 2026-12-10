import type { CSSProperties } from 'react'
import { COMMANDS_NAMESPACED, DOCS, INSTALL } from '../data/project'
import { useLang } from '../i18n/LanguageProvider'
import { CopyButton } from '../components/CopyButton'
import { Rich } from '../components/Rich'
import { Section } from '../components/Section'
import { CheckIcon } from '../components/icons'

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

const VERDICT_TONES = ['ok', 'warn', 'bad', 'question'] as const
const LENS_ORDER = ['project-management', 'research', 'software', 'data-science'] as const

export function HowItWorks({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.how
  return (
    <Section id="how" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      <ul className="commands">
        {s.commands.map((c, i) => (
          <li className="command-card reveal" key={c.name} style={stagger(i)}>
            <div className="command-card__head">
              <code className="command-card__name">{c.name}</code>
              <span className="chip">{c.kind}</span>
            </div>
            <p>
              <Rich text={c.body} />
            </p>
          </li>
        ))}
      </ul>

      <div className="subsection">
        <div className="subsection__head reveal">
          <h3 className="h3">{s.bearingTitle}</h3>
          <p className="muted">{s.bearingIntro}</p>
        </div>
        <dl className="bearing">
          {s.bearing.map((b, i) => (
            <div className="bearing__item reveal" key={b.name} style={stagger(i)}>
              <dt>
                <span className="bearing__num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {b.name}
              </dt>
              <dd>
                <Rich text={b.question} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="split">
        <div className="subsection reveal">
          <h3 className="h3">{s.verdictsTitle}</h3>
          <ul className="verdicts">
            {s.verdicts.map((v, i) => (
              <li key={v.name} className={`verdict verdict--${VERDICT_TONES[i]}`}>
                <span className="verdict__dot" aria-hidden />
                <div>
                  <p className="verdict__name">{v.name}</p>
                  <p className="verdict__body">
                    <Rich text={v.body} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="subsection reveal" style={stagger(1)}>
          <h3 className="h3">{s.layersTitle}</h3>
          <p className="muted small">
            <Rich text={s.layersIntro} />
          </p>
          <ol className="layers">
            {s.layers.map((l) => (
              <li key={l.name}>
                <p className="layers__name">{l.name}</p>
                <p className="small">
                  <Rich text={l.body} />
                </p>
              </li>
            ))}
          </ol>

          <h3 className="h3 h3--spaced">{s.lensesTitle}</h3>
          <p className="muted small">
            <Rich text={s.lensesIntro} />
          </p>
          <ul className="chips">
            {LENS_ORDER.map((key) => (
              <li key={key}>
                <a className="chip chip--link" href={DOCS.lens(key)} target="_blank" rel="noopener noreferrer">
                  {s.lenses[key]}
                  {key === 'project-management' && <span className="chip__note">{s.defaultLens}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figure className="transcript reveal">
        <figcaption className="transcript__title">{s.exampleTitle}</figcaption>
        <div className="transcript__body">
          {s.example.map(([who, line], i) =>
            who === 'gap' ? (
              <p key={i} className="transcript__gap" aria-hidden>
                {line}
              </p>
            ) : (
              <p key={i} className={`transcript__line transcript__line--${who}`}>
                <span className="transcript__who">{who === 'you' ? s.exampleYou : 'Claude'}</span>
                <span className="transcript__text">{line}</span>
              </p>
            ),
          )}
        </div>
        <p className="transcript__foot small">
          <Rich text={s.exampleFull} />
        </p>
      </figure>
    </Section>
  )
}

export function Cost({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.cost
  return (
    <Section id="cost" index={index} eyebrow={s.eyebrow} title={s.title} tone="tint">
      <ul className="stats">
        {s.stats.map((stat, i) => (
          <li className="stat reveal" key={stat.label} style={stagger(i)}>
            <span className="stat__value">{stat.value}</span>
            <span className="stat__label">{stat.label}</span>
          </li>
        ))}
      </ul>
      <dl className="facts">
        {s.rows.map((row, i) => (
          <div className="facts__row reveal" key={row.label} style={stagger(i)}>
            <dt>{row.label}</dt>
            <dd>
              <Rich text={row.body} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Install({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.install
  return (
    <Section id="install" index={index} eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
      <div className="codeblock reveal">
        <div className="codeblock__bar">
          <span className="codeblock__dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="codeblock__title">Claude Code</span>
          <CopyButton text={INSTALL.join('\n')} label={s.title} />
        </div>
        <pre>
          <code>
            {INSTALL.map((line) => (
              <span className="codeblock__line" key={line}>
                <span className="codeblock__prompt" aria-hidden>
                  ›
                </span>
                {line}
              </span>
            ))}
          </code>
        </pre>
      </div>
      <div className="install-after reveal">
        <p>{s.namespaced}</p>
        <ul className="chips">
          {COMMANDS_NAMESPACED.map((c) => (
            <li key={c}>
              <code className="chip chip--code">{c}</code>
            </li>
          ))}
        </ul>
        <p className="muted">
          <Rich text={s.more} vars={{ quickstart: t.links.quickstart }} />
        </p>
      </div>
    </Section>
  )
}

export function YourData({ index }: { index: number }) {
  const { t } = useLang()
  const s = t.data
  return (
    <Section id="data" index={index} eyebrow={s.eyebrow} title={s.title} tone="tint">
      <ul className="checklist">
        {s.points.map((p, i) => (
          <li className="reveal" key={i} style={stagger(i)}>
            <span className="checklist__icon" aria-hidden>
              <CheckIcon size={16} />
            </span>
            <p>
              <Rich text={p} />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

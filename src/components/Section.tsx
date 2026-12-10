import type { ReactNode } from 'react'
import { Rich } from './Rich'

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  tone,
  children,
}: {
  id: string
  index: number
  eyebrow: string
  title: string
  intro?: string
  tone?: 'tint' | 'deep'
  children: ReactNode
}) {
  return (
    <section id={id} className={`section${tone ? ` section--${tone}` : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow__num">{String(index).padStart(2, '0')}</span>
            <span aria-hidden className="eyebrow__dash" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {intro && (
            <p className="section-intro">
              <Rich text={intro} />
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  )
}

import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionHead } from './SectionHead'

const section = css({
  paddingTop: { base: '56px', md: '80px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '22px minmax(0, 1fr)', md: '22px 272px minmax(0, 1fr)' },
  columnGap: '14px',
  rowGap: '4px',
  alignItems: 'start',
  paddingBlock: { base: '14px', md: '16px' },
})

const ring = css({
  width: '22px',
  height: '22px',
  marginTop: { base: '2px', md: '6px' },
  borderRadius: '50%',
  border: '5px solid',
  borderColor: 'field',
  bg: 'border',
})

const year = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '24px', md: '34px' },
  lineHeight: { base: '1.1', md: '1' },
})

const details = css({
  gridColumn: { base: '2', md: '3' },
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '32px',
  fontSize: { base: '16px', md: '18px' },
  lineHeight: '1.5',
  paddingTop: { md: '4px' },
})

const description = css({
  gridColumn: { xl: '1 / -1' },
  marginTop: '6px',
  fontSize: '16px',
  color: 'textMuted',
  maxWidth: '50ch',
})

export function AboutTimeline() {
  return (
    <section className={section}>
      <SectionHead>Experience</SectionHead>
      <ol className={css({ marginTop: '16px' })}>
        {timeline.map((entry) => (
          <li key={`${entry.year}-${entry.company}-${entry.role}`} className={row}>
            <i aria-hidden="true" className={ring} />
            <span className={year}>{entry.year}</span>
            <div className={details}>
              <p className={css({ fontWeight: '600' })}>{entry.role}</p>
              <p className={css({ color: 'textMuted', fontWeight: '500' })}>{entry.company}</p>
              {entry.description ? <p className={description}>{entry.description}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

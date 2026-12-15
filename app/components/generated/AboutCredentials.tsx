import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { SectionHead } from './SectionHead'

const columns = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '48px',
  rowGap: '56px',
  paddingTop: { base: '56px', md: '80px' },
  paddingBottom: { base: '40px', md: '56px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

const list = css({
  marginTop: '16px',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '32px',
  rowGap: '8px',
  fontSize: '18px',
  lineHeight: '1.4',
  fontWeight: '500',
})

const school = css({
  marginTop: '16px',
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: '24px',
  lineHeight: '1.2',
})

const line = css({ marginTop: '6px', fontSize: '18px', lineHeight: '1.4' })

export function AboutCredentials() {
  return (
    <div className={columns}>
      <section>
        <SectionHead>Capabilities</SectionHead>
        <ul className={list}>
          {capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
      </section>
      <section>
        <SectionHead>Education</SectionHead>
        <p className={school}>{education.school}</p>
        <p className={line}>{education.degree}</p>
        <p className={line}>{education.concentration}</p>
        {education.years ? <p className={line}>{education.years}</p> : null}
      </section>
    </div>
  )
}

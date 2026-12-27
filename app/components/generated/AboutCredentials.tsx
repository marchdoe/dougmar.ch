import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { SectionHead } from './SectionHead'

export function AboutEducation() {
  return (
    <section
      className={css({
        marginTop: '7',
        paddingTop: '4',
        borderTop: '8px solid',
        borderTopColor: 'borderStrong',
        textStyle: 'base',
        lineHeight: '1.5',
      })}
    >
      <h2
        className={css({
          fontSize: { base: '34px', sm: '42px', xl: '48px' },
          lineHeight: '1',
          fontFamily: 'display',
          fontWeight: 'bold',
          marginBottom: '3',
        })}
      >
        Education
      </h2>
      <div className={css({ textStyle: 'md', fontWeight: 'bold' })}>{education.school}</div>
      <div>{education.degree}</div>
      <div>{education.concentration}</div>
      {education.years ? (
        <div className={css({ color: 'textMuted' })}>{education.years}</div>
      ) : null}
    </section>
  )
}

export function AboutCapabilities() {
  return (
    <section>
      <SectionHead>Capabilities</SectionHead>
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
          columnGap: '48px',
          rowGap: '12px',
        })}
      >
        {capabilities.map((capability) => (
          <li
            key={capability}
            className={css({ textStyle: 'lg', fontFamily: 'display', fontWeight: 'bold' })}
          >
            {capability}
          </li>
        ))}
      </ul>
    </section>
  )
}

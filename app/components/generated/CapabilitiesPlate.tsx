import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'

const h2 = css({
  fontFamily: 'display',
  fontWeight: 'light',
  fontSize: { base: '40px', lg: '64px' },
  lineHeight: '1',
  letterSpacing: '-0.02em',
})
const line = css({ fontSize: '16px', lineHeight: '1.5' })

export function CapabilitiesPlate() {
  return (
    <section
      aria-labelledby="cap-h"
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingTop: { base: '56px', lg: '96px' },
        paddingBottom: { base: '64px', lg: '104px' },
      })}
    >
      <h2 id="cap-h" className={h2}>
        Capabilities
      </h2>
      <ul
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', sm: '1fr 1fr' },
          columnGap: '32px',
          marginTop: '32px',
          borderBottom: '1px solid',
          borderBottomColor: 'fieldBorder',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              fontSize: '16px',
              lineHeight: '1.4',
              paddingBlock: '14px',
              borderTop: '1px solid',
              borderTopColor: 'fieldBorder',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '5fr 7fr' },
          columnGap: '64px',
          rowGap: '20px',
          marginTop: { base: '56px', lg: '80px' },
        })}
      >
        <h3 className={h2}>Education</h3>
        <div
          className={css({
            borderTop: '1px solid',
            borderTopColor: 'fieldBorder',
            paddingTop: '16px',
          })}
        >
          <div
            className={css({
              fontFamily: 'display',
              fontSize: { base: '24px', lg: '30px' },
              lineHeight: '1.2',
            })}
          >
            {education.school}
          </div>
          <div className={css({ marginTop: '8px' })}>
            <div className={line}>{education.degree}</div>
            <div className={`${line} ${css({ color: 'fieldInkMuted' })}`}>
              {education.concentration}
            </div>
            {education.years ? (
              <div className={`${line} ${css({ color: 'fieldInkMuted' })}`}>{education.years}</div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

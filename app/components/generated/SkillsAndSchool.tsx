import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { Rail } from './Rail'

const head = css({
  textStyle: 'xl',
  fontFamily: 'display',
  fontWeight: 'normal',
  lineHeight: '1.12',
  marginBottom: '20px',
})

const capability = css({
  display: 'flex',
  alignItems: 'baseline',
  gap: '12px',
  fontSize: '18px',
  lineHeight: '1.5',
  _before: {
    content: '""',
    flexShrink: '0',
    width: '10px',
    height: '10px',
    borderRadius: 'full',
    bg: 'accent',
  },
})

function School() {
  return (
    <div className={css({ fontSize: '18px', lineHeight: '1.5' })}>
      <h2 className={head}>Education</h2>
      <div className={css({ fontWeight: '600' })}>{education.school}</div>
      <div>{education.degree}</div>
      <div className={css({ color: 'textMuted' })}>{education.concentration}</div>
      {education.years ? (
        <div className={css({ color: 'textMuted' })}>{education.years}</div>
      ) : null}
    </div>
  )
}

export function SkillsAndSchool() {
  return (
    <section aria-label="Capabilities and education">
      <div
        aria-hidden="true"
        className={css({ height: { base: '6px', xl: '8px' }, bg: 'accent' })}
      />
      <Rail>
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: {
              base: 'minmax(0, 1fr)',
              xl: 'minmax(0, 7fr) minmax(0, 5fr)',
            },
            gap: { base: '40px', xl: '64px' },
            paddingBlock: { base: '40px', xl: '64px' },
          })}
        >
          <div>
            <h2 className={head}>Capabilities</h2>
            <ul
              className={css({
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: {
                  base: 'minmax(0, 1fr)',
                  sm: 'minmax(0, 1fr) minmax(0, 1fr)',
                },
                columnGap: '32px',
                rowGap: '10px',
              })}
            >
              {capabilities.map((item) => (
                <li key={item} className={capability}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <School />
        </div>
      </Rail>
    </section>
  )
}

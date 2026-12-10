import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { capabilities, education } from '../../content/timeline'
import { NavRow } from './NavRow'

const kicker = css({
  textStyle: '2xs',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: 'accent',
  fontWeight: 'semibold',
  marginTop: '48px',
  marginBottom: '12px',
})

export function AboutIntro() {
  const rows = [
    ['School', education.school],
    ['Degree', education.degree],
    ['Concentration', education.concentration],
    ['Years', education.years],
  ].filter((r) => r[1])
  return (
    <div
      className={css({
        paddingTop: '40px',
        paddingBottom: '56px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          textStyle: 'xl',
          lineHeight: 'snug',
          color: 'text',
          maxWidth: '36ch',
          textAlign: 'left',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {identity.statement}
      </h1>
      <NavRow />
      <div className={kicker}>Capabilities</div>
      <div className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '18px', rowGap: '6px' })}>
        {capabilities.map((cap) => (
          <span
            key={cap}
            className={css({
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              textStyle: 'sm',
              color: 'textMuted',
            })}
          >
            {cap}
          </span>
        ))}
      </div>
      <div className={kicker}>Education</div>
      {rows.map(([label, value]) => (
        <div
          key={label}
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: '1fr', md: '140px 1fr' },
            columnGap: '16px',
            paddingBlock: '10px',
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'border',
          })}
        >
          <span
            className={css({
              textStyle: '2xs',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'textFaint',
            })}
          >
            {label}
          </span>
          <span className={css({ textStyle: 'sm', color: 'text' })}>{value}</span>
        </div>
      ))}
    </div>
  )
}

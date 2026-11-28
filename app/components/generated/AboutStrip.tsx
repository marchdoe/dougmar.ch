import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { education } from '../../content/timeline'

const cellHead = css({
  fontFamily: 'body',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: 'wider',
  textStyle: 'sm',
  color: 'textFaint',
  marginBottom: '12px',
})
const big = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'lg',
  color: 'text',
  lineHeight: '1.15',
})
const list = css({ listStyle: 'none', margin: '0', padding: '0', marginTop: '8px' })
const li = css({ textStyle: 'base', color: 'textMuted', paddingBlock: '3px' })

export function AboutStrip() {
  const eduLines = [education.degree, education.concentration, education.years].filter(
    (s) => s !== ''
  )
  return (
    <section
      className={css({
        bg: 'bgAlt',
        color: 'textMuted',
        paddingBlock: 'clamp(44px, 6vw, 96px)',
        paddingInline: '6vw',
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: 'repeat(12, 1fr)' },
        gap: 'clamp(28px, 4vw, 48px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <div className={css({ gridColumn: { md: '1 / 5' } })}>
        <div className={cellHead}>Education</div>
        <div className={big}>{education.school}</div>
        <ul className={list}>
          {eduLines.map((l) => (
            <li key={l} className={li}>
              {l}
            </li>
          ))}
        </ul>
      </div>
      <div className={css({ gridColumn: { md: '5 / 9' } })}>
        <div className={cellHead}>On the course</div>
        <div className={big}>
          {personal.holesInOne} {personal.holesInOne === 1 ? 'hole in one' : 'holes in one'}
        </div>
        <ul className={list}>
          <li className={li}>{personal.sport}</li>
          {personal.teams.map((t) => (
            <li key={t} className={li}>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className={css({ gridColumn: { md: '9 / 13' } })}>
        <div className={cellHead}>Current focus</div>
        <p
          className={css({
            margin: '0',
            fontFamily: 'display',
            fontStyle: 'italic',
            textStyle: 'base',
            color: 'textMuted',
            maxWidth: '48ch',
          })}
        >
          {personal.currentFocus}
        </p>
      </div>
    </section>
  )
}

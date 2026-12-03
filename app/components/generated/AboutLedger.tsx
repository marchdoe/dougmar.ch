import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { education } from '../../content/timeline'
import { LedgerRow } from './LedgerRow'
import { ZoneHead } from './ZoneHead'

export function AboutLedger() {
  const school = [education.school, education.degree, education.concentration, education.years]
    .filter(Boolean)
    .join(', ')
  const rows = [
    { k: 'Education', v: school },
    { k: 'Holes in one', v: String(personal.holesInOne) },
    { k: 'Sport', v: personal.sport },
    { k: 'Teams', v: personal.teams.join(', ') },
    { k: 'Current focus', v: personal.currentFocus },
  ]
  return (
    <section
      className={css({
        bg: 'bgAlt',
        paddingBlock: 'clamp(36px, 6vh, 72px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <ZoneHead label="Off the clock" count="school, golf, Detroit" />
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', xl: '1fr 1fr' },
          columnGap: { base: '0', xl: 'clamp(32px, 5vw, 96px)' },
        })}
      >
        {rows.map((r) => (
          <LedgerRow key={r.k} k={r.k}>
            {r.v}
          </LedgerRow>
        ))}
      </div>
    </section>
  )
}

import { css } from '../../../styled-system/css'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const rows = [
  { rank: 'T4', name: 'Cameron Young', score: '13' },
  { rank: 'T4', name: 'Matt Fitzpatrick', score: '13' },
]

export function InTheHunt() {
  return (
    <Reveal label="In the hunt">
      <div
        className={css({
          paddingTop: { base: '48px', md: '72px' },
          paddingBottom: '8px',
          paddingInline: { base: '24px', md: '5vw' },
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })}
      >
        <SectionLabel>In the hunt</SectionLabel>
        {rows.map((row) => (
          <div
            key={row.name}
            className={css({
              display: 'grid',
              gridTemplateColumns: '40px 1fr auto',
              alignItems: 'baseline',
              gap: '12px',
              paddingBlock: '16px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'border',
              minHeight: '44px',
              _last: {
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'border',
              },
            })}
          >
            <span
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                fontSize: '15px',
                color: 'textFaint',
              })}
            >
              {row.rank}
            </span>
            <span
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                fontSize: 'clamp(17px, 4.5vw, 22px)',
                textTransform: 'uppercase',
                letterSpacing: '0.01em',
              })}
            >
              {row.name}
            </span>
            <span
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                fontSize: 'clamp(17px, 4.5vw, 22px)',
                // dark scheme: accent sits under 4.5:1 on bg, accentAlt clears it
                color: { base: 'accent', _dark: 'accentAlt' },
              })}
            >
              {'\u2212'}
              {row.score}
            </span>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const nameLine = [identity.name, identity.role].filter(Boolean).join(', ')

export function FooterLedger() {
  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        fontSize: 'xs',
        lineHeight: '1.5',
        alignItems: { base: 'flex-start', lg: 'flex-end' },
        textAlign: { base: 'left', lg: 'right' },
        maxWidth: { lg: '52ch' },
      })}
    >
      <div className={css({ color: 'text', fontWeight: 'bold' })}>{nameLine}</div>
      {/* textFaint measured under 4.5:1 on bgAlt; textMuted clears it */}
      <div className={css({ color: 'textMuted' })}>
        <b className={css({ color: 'accent', fontWeight: 'normal' })}>SPY 703.50</b> ↓2.93% · Aldie,
        39°F, cloudy · Dark by 4:43
      </div>
      <div className={css({ color: 'textMuted' })}>Guided by Voices · The War on Drugs</div>
      <div className={css({ color: 'textMuted' })}>
        Don McLean, <em className={css({ fontStyle: 'italic', color: 'text' })}>“American Pie,”</em>{' '}
        dies at 81
      </div>
    </div>
  )
}

import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const idLine = [identity.name, identity.role].filter(Boolean).join(', ')

export function Ledger() {
  return (
    <footer
      className={css({
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        bg: 'bg',
        paddingTop: '20px',
        paddingInline: '24px',
        paddingBottom: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        fontFamily: 'body',
        fontSize: '13px',
        letterSpacing: '0.02em',
        lg: {
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          paddingTop: '22px',
          paddingInline: '40px',
          paddingBottom: '30px',
        },
        xl: {
          gridArea: 'footer',
          paddingTop: '24px',
          paddingInline: '5vw',
          paddingBottom: '34px',
        },
      })}
    >
      <div className={css({ color: 'text', fontWeight: 'bold' })}>{idLine}</div>
      <div className={css({ color: 'textMuted', lg: { textAlign: 'center' } })}>
        on rotation: The War on Drugs, Wet Leg, Radiohead
      </div>
      <div
        className={css({
          color: 'text',
          fontVariantNumeric: 'tabular-nums',
          lg: { textAlign: 'right' },
        })}
      >
        SPY 724.36 <span className={css({ color: 'accent', fontWeight: 'bold' })}>+0.45%</span>
      </div>
    </footer>
  )
}

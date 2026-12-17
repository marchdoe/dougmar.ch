import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

const lab = css({
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textMuted',
  lineHeight: '1.2',
})
const pts = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontStyle: 'italic',
  fontSize: { base: '30px', md: '40px' },
  lineHeight: '1',
  letterSpacing: '-0.01em',
  color: 'text',
})
const team = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  paddingBlock: { base: '6px', md: '8px' },
  paddingInline: { base: '10px', md: '16px' },
})

function ScoreBug() {
  return (
    <div
      role="group"
      aria-label="Pistons 108, opponent 120, final"
      className={css({
        display: 'flex',
        alignItems: 'stretch',
        bg: 'surface',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'border',
      })}
    >
      <div className={team}>
        <span className={lab}>Pistons</span>
        <span className={pts}>108</span>
      </div>
      <div className={`${team} ${css({ borderLeft: '1px solid', borderLeftColor: 'border' })}`}>
        <span className={lab}>Opp</span>
        <span className={pts}>120</span>
      </div>
      <div
        className={css({
          bg: 'accent',
          color: 'accentText',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingBlock: { base: '6px', md: '8px' },
          paddingInline: { base: '10px', md: '14px' },
          fontWeight: 'bold',
          fontSize: '2xs',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          lineHeight: '1.3',
        })}
      >
        <span>Final</span>
        <b
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'bold',
            fontSize: 'base',
            letterSpacing: 'normal',
          })}
        >
          &minus;12
        </b>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <div
      className={css({
        bg: 'bg',
        color: 'text',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '12px',
        paddingTop: { base: '16px', md: '28px', xl: '36px' },
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
      })}
    >
      <ScoreBug />
      <a
        href="/"
        aria-label="Doug March, home"
        className={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '8px',
          minWidth: '44px',
          minHeight: '44px',
          color: 'text',
        })}
      >
        <BrandLockup variant="mark-only-md" mode="original" />
        <span
          className={css({
            display: { base: 'none', md: 'block' },
            fontSize: '2xs',
            fontWeight: 'bold',
            letterSpacing: 'wider',
            textTransform: 'uppercase',
            color: 'textMuted',
            textAlign: 'right',
            lineHeight: '1.4',
          })}
        >
          Thu 17 Dec
          <br />
          Aldie, VA 28°F clear
        </span>
      </a>
    </div>
  )
}

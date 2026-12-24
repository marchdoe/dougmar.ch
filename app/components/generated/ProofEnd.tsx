import { css } from '../../../styled-system/css'

export function ProofEnd() {
  return (
    <div
      className={css({
        position: 'relative',
        display: 'flex',
        justifyContent: 'flex-end',
        paddingTop: '36px',
        paddingBottom: '44px',
        marginBottom: { base: '32px', md: '40px', xl: '44px' },
      })}
    >
      <span
        aria-hidden="true"
        className={css({
          position: 'absolute',
          width: '12px',
          height: '12px',
          bottom: { base: '-12px', md: '-16px' },
          left: { base: '-12px', md: '-22px', xl: '-26px' },
          borderBottom: '1.5px solid',
          borderBottomColor: 'borderStrong',
          borderLeft: '1.5px solid',
          borderLeftColor: 'borderStrong',
        })}
      />
      <span
        aria-hidden="true"
        className={css({
          position: 'absolute',
          width: '12px',
          height: '12px',
          bottom: { base: '-12px', md: '-16px' },
          right: { base: '-12px', md: '-22px', xl: '-26px' },
          borderBottom: '1.5px solid',
          borderBottomColor: 'borderStrong',
          borderRight: '1.5px solid',
          borderRightColor: 'borderStrong',
        })}
      />
      <div
        className={css({
          border: '2px solid',
          borderColor: 'accent',
          color: 'accent',
          paddingBlock: '10px',
          paddingInline: '16px',
          transform: 'rotate(-4deg)',
          fontFamily: 'display',
          textTransform: 'uppercase',
          textAlign: 'center',
        })}
      >
        <b
          className={css({
            display: 'block',
            fontSize: '22px',
            letterSpacing: '0.08em',
            lineHeight: '1.1',
          })}
        >
          OK to ship
        </b>
        <span
          className={css({
            display: 'block',
            fontSize: '13px',
            letterSpacing: '0.06em',
            marginTop: '4px',
          })}
        >
          DM, 24 Dec 2026
        </span>
      </div>
    </div>
  )
}

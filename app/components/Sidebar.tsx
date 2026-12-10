import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'
import { DayMeta } from './generated/DayMeta'
import { HeroPhrase } from './generated/HeroPhrase'
import { RailNav } from './generated/RailNav'

export function Sidebar() {
  return (
    <header
      className={css({
        position: 'relative',
        bg: 'field',
        color: 'fieldInk',
        paddingTop: '40px',
        paddingInline: '26px',
        paddingBottom: '34px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        xl: {
          gridArea: 'rail',
          minHeight: '100vh',
          paddingTop: '56px',
          paddingInline: '44px',
          paddingBottom: '44px',
        },
      })}
    >
      <div
        aria-hidden="true"
        className={css({
          display: 'none',
          xl: {
            display: 'block',
            position: 'absolute',
            right: '10px',
            top: '0',
            bottom: '0',
            width: '28px',
            pointerEvents: 'none',
          },
        })}
      >
        <span
          className={css({
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(90deg)',
            transformOrigin: 'center',
            whiteSpace: 'nowrap',
            fontFamily: 'display',
            textTransform: 'uppercase',
            fontSize: '20px',
            letterSpacing: '0.5em',
            color: 'fieldInkMuted',
          })}
        >
          Work Index · MMXXVI
        </span>
      </div>

      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          color: 'fieldInk',
        })}
      >
        <BrandLockup variant="stacked-md" mode="original" roleLine />
      </div>

      <p
        className={css({
          fontFamily: 'display',
          fontWeight: 'normal',
          textTransform: 'uppercase',
          textAlign: 'left',
          textStyle: '2xl',
          letterSpacing: '0.01em',
          lineHeight: '1.02',
          color: 'fieldInk',
          marginTop: '30px',
          xl: { marginTop: '40px' },
        })}
      >
        <HeroPhrase />
      </p>

      <RailNav />
      <DayMeta />
    </header>
  )
}

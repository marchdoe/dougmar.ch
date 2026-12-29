import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Readings } from './Readings'

const today = [
  { label: 'Date', value: 'Mon 28 Dec 2026' },
  { label: 'Place', value: 'Aldie, Virginia' },
  { label: 'Feels like', value: '30.7°F' },
  { label: 'Humidity', value: '92%' },
]

const rod = css({ stroke: 'text' })
const grip = css({ stroke: 'accent' })

function Shaft() {
  return (
    <>
      <svg
        className={css({
          display: { base: 'block', md: 'none' },
          position: 'absolute',
          right: '0',
          top: '-70px',
          width: '100px',
          height: 'calc(100% + 46px)',
        })}
        viewBox="0 0 100 640"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path className={rod} strokeWidth={7} d="M18 0L56 520" />
        <path
          className={grip}
          strokeWidth={15}
          strokeLinecap="round"
          d="M50 446L56 566a14 14 0 0 0 28 -2"
        />
      </svg>
      <svg
        className={css({
          display: { base: 'none', md: 'block' },
          position: 'absolute',
          left: '0',
          top: '-140px',
          width: '100%',
          height: { md: '480px', xl: 'calc(100% + 110px)' },
        })}
        viewBox="0 0 1440 560"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path className={rod} strokeWidth={9} d="M855 0L1050 454" />
        <path
          className={grip}
          strokeWidth={24}
          strokeLinecap="round"
          d="M1019 382L1070 502A40 40 0 0 0 1143.500 470"
        />
      </svg>
    </>
  )
}

/** Below xl the readings stack under the statement, both clear of the shaft. */
export function ShaftStatement() {
  return (
    <section
      className={css({
        position: 'relative',
        zIndex: 0,
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        paddingTop: { base: '44px', md: '56px', xl: '72px' },
        paddingBottom: { base: '48px', md: '80px', xl: '128px' },
        paddingInline: { base: '16px', md: '32px', xl: '48px' },
        display: { base: 'block', xl: 'grid' },
        gridTemplateColumns: { xl: 'minmax(0, 760px) 280px' },
        justifyContent: { xl: 'space-between' },
      })}
    >
      <Shaft />
      <p
        className={css({
          position: 'relative',
          width: { base: '248px', md: '58%', xl: 'auto' },
          maxWidth: { md: '640px', xl: 'none' },
          fontWeight: '600',
          fontSize: { base: '18px', md: '20px', xl: '28px' },
          lineHeight: { base: '1.5', md: '1.45', xl: '1.36' },
          letterSpacing: { base: '-0.005em', xl: '-0.015em' },
        })}
      >
        {identity.statement}
      </p>
      <div
        className={css({
          position: 'relative',
          width: { base: '248px', md: '58%', xl: 'auto' },
          maxWidth: { md: '640px', xl: 'none' },
          marginTop: { base: '32px', xl: '0' },
        })}
      >
        <Readings rows={today} />
      </div>
    </section>
  )
}

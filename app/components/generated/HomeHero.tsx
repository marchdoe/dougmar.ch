import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { Cabins } from './Cabins'
import { PhoneMap } from './PhoneMap'
import { Runs } from './Runs'
import { WeatherReport } from './WeatherReport'
import { WideMap } from './WideMap'

const sky = css({ position: 'relative', overflowX: 'clip', bg: 'bg' })

const scene = css({
  position: 'relative',
  width: '100%',
  maxWidth: { base: '600px', xl: '1440px' },
  marginInline: 'auto',
})

// Sizes are the mockup's own: the name is fitted to the sky above the ridge.
const title = css({
  position: 'absolute',
  left: { base: '20px', xl: '4.45%' },
  top: { base: '16px', xl: '40px' },
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: {
    base: 'clamp(72px, 43px + 8.1vw, 112px)',
    xl: 'clamp(140px, 11.11vw, 160px)',
  },
  lineHeight: '0.88',
  letterSpacing: '-0.015em',
  textAlign: 'left',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const role = css({
  position: 'absolute',
  left: { base: '20px', xl: '4.45%' },
  top: { base: '11.9%', xl: '21.4%' },
  margin: '0',
  fontWeight: '500',
  fontSize: { base: '16px', sm: '24px' },
  lineHeight: '1.3',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

// The summit pole is the anchor, so the mark stands on it at any height.
const mark = css({
  position: 'absolute',
  left: { base: '85.56%', xl: '59.72%' },
  bottom: { base: '82.7%', xl: '93.1%' },
  transform: 'translateX(-42%)',
  lineHeight: '0',
})

const cabins = css({
  left: { base: '20px', xl: '69.4%' },
  top: { base: '20.9%', xl: '11.96%' },
  '& a + a': { top: { xl: '-26px' } },
})

// Below xl this is a full-width snow band under the map. From xl it lies over
// the scene's own box, so the statement's percentages still read off the map.
const statementBand = css({
  position: { base: 'relative', xl: 'absolute' },
  inset: { xl: '0' },
  isolation: 'isolate',
  maxWidth: { xl: '1440px' },
  marginInline: { xl: 'auto' },
  pointerEvents: { xl: 'none' },
  _before: {
    content: '""',
    display: { base: 'block', xl: 'none' },
    position: 'absolute',
    inset: '0',
    zIndex: -1,
    bg: 'field',
  },
})

const statement = css({
  position: { base: 'static', xl: 'absolute' },
  left: { xl: '4.45%' },
  top: { xl: '24.4%' },
  width: { base: 'auto', xl: '31.8%' },
  maxWidth: { base: '600px', xl: 'none' },
  marginBlock: '0',
  marginInline: { base: 'auto', xl: '0' },
  paddingInline: { base: '20px', xl: '0' },
  paddingTop: { base: '20px', xl: '0' },
  paddingBottom: { base: '28px', xl: '0' },
  pointerEvents: 'auto',
  bg: { base: 'field', xl: 'bg' },
  color: { base: 'fieldInk', xl: 'text' },
  fontSize: { base: '17px', sm: '20px', xl: 'clamp(18px, 1.39vw, 20px)' },
  lineHeight: { base: '1.55', xl: '1.5' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})

export function HomeHero() {
  return (
    <section className={sky}>
      <div className={scene}>
        <PhoneMap />
        <WideMap />
        <h1 className={title}>
          {identity.name.split(' ').map((word) => (
            <span key={word} className={css({ display: 'block' })}>
              {word}{' '}
            </span>
          ))}
        </h1>
        <p className={role}>{identity.role}</p>
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <WeatherReport />
        <Cabins className={cabins} />
        <Runs />
      </div>
      <div className={statementBand}>
        <p className={statement}>{identity.statement}</p>
      </div>
    </section>
  )
}

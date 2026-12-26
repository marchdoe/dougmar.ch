import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { Cabins } from './Cabins'
import { Treeline } from './Trees'

const sky = css({
  position: 'relative',
  overflow: 'hidden',
  bg: 'bg',
  color: 'text',
  height: { base: '212px', sm: '240px', xl: '300px' },
})

const scene = css({
  position: 'relative',
  height: '100%',
  maxWidth: '1440px',
  marginInline: 'auto',
})

const cableNear = css({
  display: { base: 'block', xl: 'none' },
  position: 'absolute',
  left: '0',
  top: '0',
  width: 'calc(100% - 52px)',
  height: '100%',
  overflow: 'visible',
  stroke: 'borderStrong',
})

const cableWide = css({
  display: { base: 'none', xl: 'block' },
  position: 'absolute',
  left: '0',
  top: '0',
  width: 'calc(100% - 104px)',
  height: '100%',
  overflow: 'visible',
  stroke: 'borderStrong',
})

const peak = css({
  position: 'absolute',
  right: '0',
  top: { base: '76px', xl: '88px' },
  width: { base: '180px', xl: '360px' },
  height: { base: '130px', xl: '260px' },
  overflow: 'visible',
})

const pole = css({
  position: 'absolute',
  right: { base: '50.5px', xl: '101.5px' },
  top: { base: '70px', xl: '78px' },
  width: { base: '3px', xl: '5px' },
  height: { base: '18px', xl: '32px' },
  bg: 'field',
})

const mark = css({
  position: 'absolute',
  zIndex: 1,
  left: { base: 'calc(100% - 52px)', xl: 'calc(100% - 104px)' },
  bottom: { base: '140px', sm: '168px', xl: '220px' },
  transform: 'translateX(-42%)',
  lineHeight: '0',
})

const byline = css({
  position: 'absolute',
  zIndex: 1,
  left: { base: '20px', xl: '64px' },
  top: { base: '12px', xl: '32px' },
})

const name = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '28px', xl: '32px' },
  lineHeight: '1',
  _hover: { color: 'accent' },
})

const role = css({
  margin: '0',
  fontWeight: '500',
  fontSize: { base: '16px', xl: '18px' },
  lineHeight: '1.3',
})

const cabins = css({
  left: { base: '20px', xl: '64px' },
  top: { base: '100px', sm: '112px', xl: '168px' },
  '& a + a': { top: { xl: '-6px' } },
})

function Scenery() {
  return (
    <>
      <svg className={cableNear} aria-hidden="true">
        <line x1="-900" y1="88" x2="100%" y2="88" strokeWidth="2" />
      </svg>
      <svg className={cableWide} aria-hidden="true">
        <line x1="-900" y1="181" x2="0" y2="150" strokeWidth="3" />
        <line x1="0" y1="150" x2="100%" y2="106" strokeWidth="3" />
      </svg>
      <div className={pole} />
      <svg className={peak} viewBox="0 0 180 130" aria-hidden="true">
        <path
          className={css({ fill: 'field' })}
          d="M128 8L136 24L146 32L154 50L170 64L180 84L206 106L240 200H0L30 130L46 104L62 92L74 66L92 52L104 32L116 22z"
        />
        <path
          className={css({ fill: 'fieldBorder' })}
          d="M128 8L136 24L146 32L154 50L170 64L180 84L206 106L240 200H176L152 108L140 84L146 62L130 44L134 26z"
        />
      </svg>
    </>
  )
}

export function InnerSky({ current }: { current: 'work' | 'about' }) {
  return (
    <header className={sky}>
      <div className={scene}>
        <Scenery />
        <div className={byline}>
          <a href="/" className={name}>
            {identity.name}
          </a>
          <p className={role}>{identity.role}</p>
        </div>
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <Cabins className={cabins} current={current} />
      </div>
      <div className={css({ position: 'absolute', left: '0', right: '0', bottom: '0' })}>
        <Treeline />
      </div>
    </header>
  )
}

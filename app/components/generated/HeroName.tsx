import { css, cx } from '../../../styled-system/css'
import { Bow } from './Bow'

const name = css({
  textStyle: 'hero',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  letterSpacing: '-0.045em',
  color: 'accentText',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
  xl: {
    position: 'absolute',
    left: '0px',
    right: '0px',
    top: '282px',
    height: '204px',
    display: 'flex',
    justifyContent: 'space-between',
    bg: 'accent',
    borderBlockWidth: 'var(--sel)',
    borderBlockStyle: 'solid',
    borderBlockColor: 'borderStrong',
  },
})

/* Strip height includes its white edges, so the phone fold holds the nav. */
const strip = css({
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  height: { base: '104px', md: '172px', xl: 'auto' },
  paddingInline: 'var(--rail)',
  bg: 'accent',
  borderBlockWidth: { base: 'var(--sel)', xl: '0px' },
  borderBlockStyle: 'solid',
  borderBlockColor: 'borderStrong',
})

const second = css({
  justifyContent: 'flex-end',
  marginTop: { base: '96px', md: '150px', xl: '0px' },
})

const word = css({ display: 'block', transform: 'translateY(-0.02em)' })

const bowLayer = css({
  position: 'absolute',
  inset: '0',
  zIndex: '2',
  pointerEvents: 'none',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const phoneBow = css({
  display: { base: 'block', xl: 'none' },
  position: 'absolute',
  left: '50%',
  top: { base: '179px', md: '278px' },
  width: { base: '270px', md: '380px' },
  marginLeft: { base: '-135px', md: '-190px' },
})

const wideBow = css({
  display: { base: 'none', xl: 'block' },
  position: 'absolute',
  left: '45.7%',
  top: '372px',
  width: 'clamp(568px, 44.4vw, 640px)',
  transform: 'translate(-50%, -47.14%)',
})

export function HeroName() {
  return (
    <>
      <h1 className={name}>
        <span className={strip}>
          <span className={word}>Doug</span>
        </span>{' '}
        <span className={cx(strip, second)}>
          <span className={word}>March</span>
        </span>
      </h1>
      <div className={bowLayer} aria-hidden="true">
        <div className={phoneBow}>
          <Bow variant="flat" />
        </div>
        <div className={wideBow}>
          <Bow variant="tied" />
        </div>
      </div>
    </>
  )
}

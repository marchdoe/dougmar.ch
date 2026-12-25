import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { HeroName } from './HeroName'
import { HolidayTag } from './HolidayTag'
import { NavBlocks } from './NavBlocks'

const lid = css({
  position: 'relative',
  display: { base: 'grid', xl: 'block' },
  gridTemplateColumns: 'minmax(0, 1fr)',
  height: { xl: '856px' },
})

const mark = css({
  position: 'absolute',
  zIndex: '3',
  left: 'var(--rail)',
  top: { base: '20px', md: '28px', xl: '44px' },
  display: 'block',
})

const under = css({
  position: { base: 'relative', xl: 'static' },
  zIndex: '1',
  display: { md: 'grid', xl: 'block' },
  gridTemplateColumns: { md: '1fr 1fr' },
  columnGap: { md: '150px' },
  paddingInline: { base: 'var(--rail)', xl: '0px' },
  paddingTop: { md: '36px', xl: '0px' },
})

/* Both paragraphs drop the browser's default margin: it pushed them below
   their set positions at 1440 and out of the first fold at 360. */
const role = css({
  margin: '0px',
  gridColumn: { md: '2' },
  gridRow: { md: '1' },
  position: { xl: 'absolute' },
  left: { xl: 'var(--rail)' },
  top: { xl: '192px' },
  width: { xl: '360px' },
  paddingTop: { base: '16px', md: '0px' },
  paddingBottom: { base: '14px', md: '20px', xl: '0px' },
  bg: 'bg',
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: { base: '20px', md: '24px' },
  lineHeight: { base: '1.3', xl: '1.25' },
  letterSpacing: '-0.015em',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})

const statement = css({
  margin: '0px',
  gridColumn: { md: '1' },
  gridRow: { md: '1 / 3' },
  position: { xl: 'absolute' },
  left: { xl: 'var(--rail)' },
  top: { xl: '536px' },
  width: { xl: 'min(440px, 31vw)' },
  maxWidth: { base: '50ch', xl: 'none' },
  paddingTop: { base: '18px', md: '0px' },
  paddingBottom: { base: '34px', md: '40px', xl: '0px' },
  bg: 'bg',
  fontSize: { base: '18px', xl: '21px' },
  lineHeight: { base: '1.55', xl: '1.5' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '240ms',
})

export function Lid() {
  return (
    <header className={lid}>
      <a href="/" aria-label="Doug March, home" className={mark}>
        <BrandLockup variant="mark-only-md" mode="original" />
      </a>
      <HolidayTag />
      <HeroName />
      <div className={under}>
        <p className={role}>{identity.role}</p>
        <NavBlocks place="lid" />
        <p className={statement}>{identity.statement}</p>
      </div>
    </header>
  )
}

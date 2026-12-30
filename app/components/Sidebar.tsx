import { css, cx } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'
import { Net } from './generated/Net'

// The strip is 150px with its padding inside, so the net's mouth and the goal line both
// land on 150px, where the crease starts.
const goalEnd = css({
  boxSizing: 'border-box',
  position: 'relative',
  height: { base: '84px', xl: '150px' },
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingInline: { base: '24px', sm: '104px', xl: '200px' },
  paddingTop: { base: '0px', xl: '26px' },
  _after: {
    content: '""',
    position: 'absolute',
    zIndex: '1',
    left: { base: '0', sm: '18px', xl: '40px' },
    right: { base: '0', sm: '18px', xl: '40px' },
    bottom: { base: '-3px', xl: '-4px' },
    height: { base: '6px', xl: '8px' },
    bg: 'accent',
  },
})

const navLink = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: '48px',
  minWidth: '64px',
  textStyle: 'xl',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: 'xl', xl: '48px' },
  lineHeight: '1.08',
  '&:hover': { color: 'accent' },
})

// The page marks itself with data-page, and the matching link turns red.
const workLink = css({
  '[data-ice]:has([data-page=work]) &': { color: 'accent' },
})

const aboutLink = css({
  justifyContent: 'flex-end',
  '[data-ice]:has([data-page=about]) &': { color: 'accent' },
})

const word = css({ bg: 'bg' })

const crease = css({
  boxSizing: 'border-box',
  position: 'absolute',
  left: '50%',
  top: { base: '84px', xl: '150px' },
  transform: 'translateX(-50%)',
  width: { base: '136px', xl: '268px' },
  height: { base: '76px', xl: '124px' },
  paddingTop: { base: '7px', xl: '22px' },
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  bg: 'surface',
  borderStyle: 'solid',
  borderColor: 'accent',
  borderTopWidth: '0px',
  borderLeftWidth: { base: '5px', xl: '8px' },
  borderRightWidth: { base: '5px', xl: '8px' },
  borderBottomWidth: { base: '5px', xl: '8px' },
  borderBottomLeftRadius: { base: '68px', xl: '130px' },
  borderBottomRightRadius: { base: '68px', xl: '130px' },
})

export function Sidebar() {
  return (
    <header
      className={css({
        position: 'relative',
        zIndex: '2',
        height: { base: '176px', xl: '298px' },
      })}
    >
      <nav className={goalEnd} aria-label="Main">
        <a href="/work" className={cx(navLink, workLink)}>
          <span className={word}>Work</span>
        </a>
        <Net end="near" />
        <a href="/about" className={cx(navLink, aboutLink)}>
          <span className={word}>About</span>
        </a>
      </nav>
      <div className={crease}>
        <a href="/" aria-label="Doug March, home" className={css({ display: 'block' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      </div>
    </header>
  )
}

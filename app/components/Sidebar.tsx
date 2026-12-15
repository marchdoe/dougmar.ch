import { css, cx } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

// On a page that draws a court, the two links are lettered up the corner strips
// and the mark sits in the free throw circle. Pages without a court get the
// same three things as a royal band in normal flow, clear of their content.
const nav = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '80px',
  paddingInline: { base: '20px', md: '48px' },
  bg: 'field',
  '[data-shell]:has([data-court]) &': {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    zIndex: '2',
    height: '0',
    minHeight: '0',
    paddingInline: '0',
    bg: 'surface',
  },
  // /work carries its own masthead and nav (#561).
  '[data-shell]:has(nav[aria-label=Primary]) &': { display: 'none' },
})

// The line height is the label's box width once it is set vertically, so it
// has to hold the face's full ascent and descent.
const strip = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '26px',
  lineHeight: '1.25',
  color: 'fieldInk',
  '[data-shell]:has([data-court]) &': {
    position: 'absolute',
    top: '0',
    width: 'max(44px, var(--strip-w))',
    height: 'var(--strip-h)',
    writingMode: 'vertical-rl',
    fontSize: { base: '26px', md: '40px', xl: '44px' },
    color: 'text',
    _hover: { color: 'accentAlt' },
  },
})

const workStrip = css({
  '[data-shell]:has([data-court]) &': { left: '0', paddingRight: 'var(--strip-pad)' },
  '[data-shell]:has([data-court][data-page=work]) &': { color: 'accentAlt' },
})

const aboutStrip = css({
  '[data-shell]:has([data-court]) &': { right: '0', paddingLeft: 'var(--strip-pad)' },
  '[data-shell]:has([data-court][data-page=about]) &': { color: 'accentAlt' },
})

const upward = css({
  '[data-shell]:has([data-court]) &': { transform: 'rotate(180deg)' },
})

const bandMark = css({
  display: 'block',
  '[data-shell]:has([data-court]) &': { display: 'none' },
})

export function Sidebar() {
  return (
    <nav aria-label="Main" className={nav}>
      <a href="/work" className={cx(strip, workStrip)}>
        <span className={upward}>Work</span>
      </a>
      <a href="/" aria-label="Doug March, home" className={bandMark}>
        <BrandLockup variant="mark-only-md" mode="original" />
      </a>
      <a href="/about" className={cx(strip, aboutStrip)}>
        <span>About</span>
      </a>
    </nav>
  )
}

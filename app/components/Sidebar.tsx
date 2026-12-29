import { css, cx } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'
import { tileHover, tiles, wordType } from './generated/Tiles'

const header = css({
  '--c': '44px',
  width: '100%',
  maxWidth: '1536px',
  marginInline: 'auto',
  paddingTop: { base: '20px', lg: '28px' },
  paddingInline: { base: '20px', sm: '32px', lg: '48px' },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
})

const mark = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 'none',
  width: { base: '88px', sm: '72px' },
  height: { base: '88px', sm: '72px' },
  bg: 'surface',
})

// Nine 44px squares do not fit beside the mark at 360, so the two words stack
// there and keep their full size. They share one line from 640 up.
const words = css({
  display: 'flex',
  flexDirection: { base: 'column', sm: 'row' },
  alignItems: 'flex-start',
  columnGap: '28px',
  rowGap: '0',
})

export function Sidebar() {
  return (
    <header data-inner-shell="" className={header}>
      <a href="/" aria-label="Doug March, home" className={mark}>
        <BrandLockup variant="mark-only-md" mode="original" />
      </a>
      <nav aria-label="Main" className={words}>
        <a href="/work" aria-label="Work" className={cx(wordType, tileHover)}>
          {tiles('Work', 'nav')}
        </a>
        <a href="/about" aria-label="About" className={cx(wordType, tileHover)}>
          {tiles('About', 'nav')}
        </a>
      </nav>
    </header>
  )
}

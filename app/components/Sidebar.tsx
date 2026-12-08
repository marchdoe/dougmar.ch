import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { BrandLockup } from './BrandLockup'

const linkCls = css({
  fontFamily: 'body',
  fontWeight: 'bold',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  textStyle: 'sm',
  letterSpacing: 'wide',
  color: 'textMuted',
  paddingBlock: '2',
  paddingInline: '1',
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '2',
  _hover: { color: 'accent', boxShadow: 'inset 0 -1px 0 currentColor' },
})

const idxCls = css({ color: 'accent', fontWeight: 'bold', fontVariantNumeric: 'tabular-nums' })

export function Sidebar() {
  return (
    <header
      className={css({
        bg: 'bg',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: { base: '2', md: '3' },
        paddingTop: { base: '3', md: '6' },
        paddingBottom: { base: '2', md: '6' },
        paddingInline: { base: '4', md: '6', xl: '8' },
      })}
    >
      <a
        href="/"
        aria-label="Doug March, home"
        className={css({ color: 'text', _hover: { color: 'text' } })}
      >
        <BrandLockup variant="stacked-lg" mode="single-color" color="text" />
      </a>
      <nav
        aria-label="Primary"
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: '5',
          rowGap: '1',
        })}
      >
        <a href="/#work" className={linkCls}>
          <span className={idxCls}>01</span> work
        </a>
        <a href="/about" className={linkCls}>
          <span className={idxCls}>02</span> about
        </a>
        <a href={`mailto:${identity.email}`} className={linkCls}>
          <span className={idxCls}>03</span> contact
        </a>
      </nav>
    </header>
  )
}

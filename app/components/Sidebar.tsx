import { css } from '../../styled-system/css'
import { identity } from '../content/about'

// The shell's nav is folded into the hero card; this is the ink foot band.
const foot = css({
  bg: 'text',
  color: 'fieldInk',
  paddingTop: { base: '18px', xl: '14px' },
  paddingBottom: { base: '22px', xl: '14px' },
  paddingInline: { base: '16px', sm: '32px', xl: '48px' },
})

const inner = css({
  maxWidth: '1180px',
  marginInline: 'auto',
  display: 'flex',
  flexWrap: 'wrap',
  rowGap: '0',
  columnGap: '26px',
  alignItems: 'center',
  justifyContent: 'space-between',
})

// #C9D3DA has no token; fieldInkMuted is the nearest light ink on the ink band.
const place = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontSize: '14px',
  color: 'fieldInkMuted',
})

const links = css({ display: 'flex', flexWrap: 'wrap', columnGap: '14px' })

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '44px',
  minWidth: '44px',
  paddingInline: '4px',
  fontSize: '14px',
  color: 'fieldInk',
  textUnderlineOffset: '4px',
  _hover: { color: 'fieldInkMuted' },
})

export function Sidebar() {
  return (
    <footer className={foot}>
      <div className={inner}>
        <span className={place}>{identity.name}, Ashburn, Virginia</span>
        <div className={links}>
          <a href={`mailto:${identity.email}`} className={link}>
            {identity.email}
          </a>
          <a href="/work" className={link}>
            Work
          </a>
          <a href="/about" className={link}>
            About
          </a>
        </div>
      </div>
    </footer>
  )
}

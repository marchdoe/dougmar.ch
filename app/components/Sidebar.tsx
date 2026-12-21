import { css } from '../../styled-system/css'
import { identity } from '../content/about'

// The mockup's footer band is #3A2216, which is the borderStrong token used here as a ground.
const foot = css({
  bg: 'borderStrong',
  color: 'fieldInk',
  paddingBlock: '28px',
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
  display: 'flex',
  flexWrap: 'wrap',
  rowGap: '8px',
  columnGap: '28px',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontSize: '14px',
})

const who = css({ color: 'fieldInkMuted' })

const links = css({ display: 'flex', flexWrap: 'wrap', rowGap: '8px', columnGap: '24px' })

const link = css({
  minHeight: '44px',
  minWidth: '44px',
  paddingInline: '4px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '600',
  color: 'fieldInk',
  borderBottom: '2px solid',
  borderBottomColor: 'fieldInkMuted',
  _hover: { borderBottomColor: 'fieldInk' },
})

export function Sidebar() {
  return (
    <footer className={foot}>
      <span className={who}>
        {identity.name}, {identity.role}, Ashburn, Virginia
      </span>
      <div className={links}>
        <a href="/work" className={link}>
          Work
        </a>
        <a href="/about" className={link}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={link}>
          {identity.email}
        </a>
      </div>
    </footer>
  )
}

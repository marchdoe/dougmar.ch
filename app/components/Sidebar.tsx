import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const foot = css({
  paddingTop: '24px',
  paddingBottom: '40px',
  paddingInline: { base: '16px', md: '24px', xl: '48px' },
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  rowGap: '0',
  columnGap: '24px',
  fontSize: '14px',
  color: 'textMuted',
  borderTop: '1px solid',
  borderTopColor: 'border',
  bg: 'bg',
})

const who = css({
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  columnGap: '12px',
  flexBasis: { base: '100%', md: 'auto' },
  marginRight: { md: 'auto' },
})

const name = css({ fontFamily: 'display', fontWeight: 'bold', color: 'text' })

const role = css({ color: 'textMuted' })

const link = css({
  minHeight: '44px',
  minWidth: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  _hover: { color: 'accent' },
})

export function Sidebar() {
  return (
    <footer className={foot}>
      <span className={who}>
        <span className={name}>{identity.name}</span>
        <span className={role}>{identity.role}</span>
      </span>
      <a href={`mailto:${identity.email}`} className={link}>
        {identity.email}
      </a>
      <a href="/work" className={link}>
        Work
      </a>
      <a href="/about" className={link}>
        About
      </a>
    </footer>
  )
}

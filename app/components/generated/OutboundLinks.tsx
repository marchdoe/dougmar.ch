import { css } from '../../../styled-system/css'
import { cell, label } from './styles'

type Outbound = { label: string; text: string; href: string }

const group = css({
  gridColumn: '1 / -1',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1px',
  bg: 'borderStrong',
  minWidth: '0px',
})

const item = css({
  flexGrow: 1,
  flexBasis: { base: '100%', md: '30%' },
  minHeight: '96px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

const anchor = css({
  display: 'inline-flex',
  alignItems: 'flex-end',
  minHeight: '44px',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: { base: 'base', md: 'lg' },
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
})

export function OutboundLinks({ links }: { links: Outbound[] }) {
  if (links.length === 0) return null
  return (
    <div className={group}>
      {links.map((l) => (
        <div key={l.label} className={`${cell} ${item}`}>
          <span className={label}>{l.label}</span>
          <a href={l.href} className={anchor}>
            {l.text}
          </a>
        </div>
      ))}
    </div>
  )
}

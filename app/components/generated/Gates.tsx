import { css, cx } from '../../../styled-system/css'
import { lbl } from './styles'

type Gate = { href: string; label: string; name: string }

const navClass = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  borderTopWidth: '2px',
  borderTopStyle: 'solid',
  borderTopColor: 'fieldInk',
  '& > a + a': {
    borderLeftWidth: '1px',
    borderLeftStyle: 'solid',
    borderLeftColor: 'fieldBorder',
    paddingLeft: '14px',
  },
})

const linkClass = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  minHeight: { base: '64px', xl: '84px' },
  paddingTop: '10px',
  paddingBottom: '10px',
  paddingRight: '12px',
  gap: '4px',
  minWidth: '0',
})

const goClass = css({
  fontFamily: 'display',
  fontSize: { base: '22px', md: '28px', xl: '40px' },
  lineHeight: '1',
  color: 'fieldInk',
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '8px',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  'a:hover &': { color: 'accentAlt' },
})

const arrowClass = css({
  fontStyle: 'normal',
  fontFamily: 'body',
  fontSize: { base: '18px', md: '20px' },
  color: 'accentAlt',
})

export function Gates({ items, className }: { items: Gate[]; className?: string }) {
  return (
    <nav aria-label="Main" className={cx(navClass, className)}>
      {items.map((item) => (
        <a key={item.href} href={item.href} className={linkClass}>
          <span className={cx(lbl, css({ color: 'fieldInkMuted' }))}>{item.label}</span>
          <span className={goClass}>
            {item.name} <i className={arrowClass}>→</i>
          </span>
        </a>
      ))}
    </nav>
  )
}

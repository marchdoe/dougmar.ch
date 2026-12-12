import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { cell, label } from './styles'

const strip = css({
  border: '2px solid',
  borderColor: 'borderStrong',
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    md: 'repeat(6, minmax(0, 1fr))',
    xl: 'repeat(12, minmax(0, 1fr))',
  },
  gap: '1px',
  bg: 'borderStrong',
  marginTop: '-2px',
})

const foot = css({
  minHeight: '76px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gridColumn: { md: 'span 2', xl: 'span 3' },
})

const footWide = css({
  minHeight: '76px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gridColumn: { base: '1 / -1', md: 'span 2', xl: 'span 6' },
})

const footVal = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'sm',
  lineHeight: '1.1',
  minHeight: '44px',
  display: 'flex',
  alignItems: 'flex-end',
})

const nameLink = css({
  display: 'inline-flex',
  alignItems: 'flex-end',
  minHeight: '44px',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
})

const mailLink = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: { base: 'xs', md: 'sm' },
  lineHeight: '1.1',
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'flex-end',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
})

export function FootStrip() {
  return (
    <footer className={strip}>
      <div className={`${cell} ${footWide}`}>
        <span className={label}>Drawn by</span>
        <div className={footVal}>
          <span>
            <a href="/about" className={nameLink}>
              {identity.name}
            </a>{' '}
            · Ashburn, Virginia
          </span>
        </div>
      </div>
      <div className={`${cell} ${foot}`}>
        <span className={label}>Contact</span>
        <a href={`mailto:${identity.email}`} className={mailLink}>
          {identity.email}
        </a>
      </div>
      <div className={`${cell} ${foot}`}>
        <span className={label}>Rev</span>
        <div className={footVal}>© 2026</div>
      </div>
    </footer>
  )
}

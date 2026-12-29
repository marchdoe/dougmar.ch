import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const foot = css({
  bg: 'text',
  color: 'surface',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: 'auto 1fr auto' },
  alignItems: { sm: 'center' },
  rowGap: { base: '20px', sm: '16px' },
  columnGap: { base: '20px', sm: '32px' },
  paddingTop: { base: '40px', sm: '44px' },
  paddingBottom: { base: '48px', sm: '44px' },
  paddingInline: { base: '20px', sm: '32px' },
  '@media (min-width: 1360px)': {
    paddingTop: '48px',
    paddingBottom: '48px',
    paddingInline: 'max(48px, calc((100vw - 1440px) / 2))',
  },
})

const name = css({ fontFamily: 'display', fontWeight: 'bold', fontSize: '36px', lineHeight: '1' })

const line = css({ margin: '0', fontSize: '16px', color: 'bgAlt' })

const links = css({ display: 'flex', flexWrap: 'wrap', rowGap: '4px', columnGap: '28px' })

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontWeight: '600',
  fontSize: '17px',
  '&:hover': { color: 'bg' },
})

export function SiteFooter() {
  return (
    <footer className={foot}>
      <strong className={name}>{identity.name}</strong>
      <div>
        <p data-inner-shell="" className={line}>
          {identity.role}
        </p>
        <p className={line}>Ashburn, Virginia</p>
      </div>
      <nav aria-label="Footer" className={links}>
        <a href="/work" className={link}>
          Work
        </a>
        <a href="/about" className={link}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={link}>
          {identity.email}
        </a>
      </nav>
    </footer>
  )
}

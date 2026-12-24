import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const linkCls = css({
  minHeight: '44px',
  minWidth: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: '14px',
  border: '1px solid',
  borderColor: 'fieldBorder',
  textDecoration: 'none',
  fontSize: '15px',
  color: 'fieldInk',
  _hover: { bg: 'fieldInk', color: 'field' },
})

export function SiteFoot() {
  const mail = `mailto:${identity.email}`
  return (
    <footer className={css({ bg: 'field', color: 'fieldInk' })}>
      <div
        className={css({
          maxWidth: '1440px',
          marginInline: 'auto',
          display: 'grid',
          gap: '14px',
          gridTemplateColumns: { base: '1fr', md: '1fr auto' },
          alignItems: { md: 'center' },
          paddingTop: { base: '28px', md: '32px', xl: '36px' },
          paddingBottom: { base: '32px', md: '32px', xl: '36px' },
          paddingInline: { base: '20px', md: '40px', xl: '48px' },
        })}
      >
        <div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '22px',
              color: 'fieldInk',
            })}
          >
            {identity.name}
          </div>
          <p className={css({ margin: '0px', fontSize: '15px', color: 'fieldInkMuted' })}>
            {identity.role}. Ashburn, Virginia.{' '}
            <a href={mail} className={css({ color: 'fieldInk', _hover: { color: 'fieldInk' } })}>
              {identity.email}
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className={css({ display: 'flex', gap: '8px', flexWrap: 'wrap' })}>
          <a href="/work" className={linkCls}>
            Work
          </a>
          <a href="/about" className={linkCls}>
            About
          </a>
          <a href={mail} className={linkCls}>
            Email
          </a>
        </nav>
      </div>
    </footer>
  )
}

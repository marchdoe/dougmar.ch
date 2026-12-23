import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const navLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontWeight: 'bold',
  borderBottom: '1px solid',
  borderBottomColor: 'fieldBorder',
})

export function Sidebar() {
  return (
    <footer
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginInline: { base: '-18px', md: '-32px', xl: '-40px' },
        paddingInline: { base: '18px', md: '32px', xl: '40px' },
        paddingTop: '28px',
        paddingBottom: '32px',
        display: 'grid',
        gap: '16px',
        gridTemplateColumns: { base: '1fr', md: '1fr auto' },
        alignItems: { md: 'end' },
      })}
    >
      <div>
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: 'xl',
            lineHeight: '1',
            color: 'fieldInk',
          })}
        >
          {identity.name}
        </p>
        <p className={css({ color: 'fieldInkMuted', textStyle: 'sm', marginTop: '2' })}>
          {identity.role} · Ashburn, Virginia · {identity.email}
        </p>
      </div>
      <nav
        aria-label="Footer"
        className={css({ display: 'flex', columnGap: '22px', flexWrap: 'wrap' })}
      >
        <a href="/work" className={navLink}>
          Work
        </a>
        <a href="/about" className={navLink}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={navLink}>
          Email
        </a>
      </nav>
    </footer>
  )
}

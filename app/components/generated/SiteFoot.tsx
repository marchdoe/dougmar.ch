import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const link = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontWeight: 'bold',
  '&:is(:hover, :focus-visible)': {
    textDecoration: 'underline',
    textUnderlineOffset: '0.25em',
  },
})

export function SiteFoot() {
  return (
    <footer
      className={css({
        bg: 'borderStrong',
        color: 'text',
        paddingTop: { base: '40px', sm: '48px' },
        paddingBottom: { base: '56px', sm: '48px' },
        paddingInline: { base: '20px', sm: '48px' },
      })}
    >
      <div
        className={css({
          maxWidth: '1344px',
          marginInline: 'auto',
          display: 'flex',
          flexDirection: { base: 'column', sm: 'row' },
          alignItems: { sm: 'flex-end' },
          justifyContent: { sm: 'space-between' },
          gap: '16px',
        })}
      >
        <div>
          <b
            className={css({
              display: 'block',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '48px',
              lineHeight: '1',
              textTransform: 'uppercase',
              marginBottom: '8px',
            })}
          >
            {identity.name}
          </b>
          {identity.role}, Ashburn, Virginia
        </div>
        <div className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '28px', rowGap: '0' })}>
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
      </div>
    </footer>
  )
}

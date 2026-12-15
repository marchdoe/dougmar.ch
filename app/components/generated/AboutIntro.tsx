import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const intro = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) 300px' },
  columnGap: '64px',
  rowGap: '28px',
  alignItems: 'end',
  paddingTop: { base: '16px', md: '32px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

const standfirst = css({
  fontSize: { base: '22px', md: '28px' },
  lineHeight: '1.4',
  fontWeight: '500',
  maxWidth: '46ch',
})

const contact = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontSize: '18px',
  fontWeight: '600',
  color: 'text',
  textDecoration: 'underline',
  textUnderlineOffset: '5px',
  _hover: { textDecorationThickness: '3px' },
})

export function AboutIntro() {
  return (
    <section className={intro}>
      <p className={standfirst}>{identity.statement}</p>
      <div>
        <p className={css({ fontSize: '18px', color: 'textMuted' })}>{identity.role}</p>
        <a href={`mailto:${identity.email}`} className={contact}>
          {identity.email}
        </a>
      </div>
    </section>
  )
}

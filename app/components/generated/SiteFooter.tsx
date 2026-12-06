import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const strip = css({
  display: 'flex',
  flexWrap: 'wrap',
  rowGap: '8px',
  columnGap: '28px',
  alignItems: 'center',
  fontFamily: 'body',
  fontSize: 'sm',
  color: 'textMuted',
  gridColumn: { md: '1 / -1' },
})

const ruled = css({
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  paddingTop: '20px',
})

// accentAlt for small type: accent lands near 4.2:1 on the light ground.
const key = css({
  color: 'accentAlt',
  fontFamily: 'display',
  fontSize: '2xs',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  marginRight: '8px',
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '44px',
  minWidth: '44px',
  color: 'accentAlt',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
})

export function SiteFooter() {
  const who = [identity.name, identity.role].filter(Boolean).join(', ')
  return (
    <footer
      className={css({
        marginTop: '48px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: '32px',
        paddingBottom: '56px',
        paddingInline: { base: '7vw', lg: '6vw' },
        display: 'grid',
        gap: '24px',
        gridTemplateColumns: { md: '1fr 1fr' },
        alignItems: { md: 'end' },
      })}
    >
      <figure className={css({ margin: '0' })}>
        <blockquote
          className={css({
            margin: '0',
            fontFamily: 'display',
            fontSize: 'sm',
            lineHeight: '1.6',
            color: 'text',
            maxWidth: '58ch',
          })}
        >
          “Never allow someone to be your priority while allowing yourself to be their option.”
        </blockquote>
        <figcaption
          className={css({
            marginTop: '8px',
            fontFamily: 'display',
            fontSize: '2xs',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'textMuted',
          })}
        >
          Mark Twain
        </figcaption>
      </figure>
      <div className={strip}>
        <span>
          <span className={key}>On rotation</span>My Morning Jacket, The War on Drugs.
        </span>
      </div>
      <div className={`${strip} ${ruled}`}>
        <span>
          <span className={key}>Who</span>
          {who}
        </span>
        <span>
          <span className={key}>Where</span>Aldie, VA
        </span>
        <span>
          <span className={key}>Contact</span>
          <a href={`mailto:${identity.email}`} className={link}>
            {identity.email}
          </a>
        </span>
        <span>
          <span className={key}>Index</span>
          <a href="/about" className={link}>
            About
          </a>
          {' · '}
          <a href="/work" className={link}>
            Work
          </a>
        </span>
      </div>
    </footer>
  )
}

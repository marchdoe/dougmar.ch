import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const slab = css({
  display: 'block',
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  // dark scheme: accent sits under 4.5:1 on bgAlt, accentAlt clears it
  color: { base: 'accent', _dark: 'accentAlt' },
  marginBottom: '8px',
})

const fline = css({
  fontSize: '13px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'textMuted',
  marginTop: '6px',
})

export function Colophon() {
  return (
    <footer
      id="contact"
      className={css({
        bg: 'bgAlt',
        color: 'text',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: '48px',
        paddingBottom: '56px',
        paddingInline: { base: '24px', md: '5vw' },
      })}
    >
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: '1fr 1fr 1.2fr' },
          rowGap: '26px',
          columnGap: '48px',
          alignItems: 'start',
        })}
      >
        <div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '22px',
              letterSpacing: '-0.01em',
              lineHeight: '1.2',
            })}
          >
            {identity.name}
          </div>
          <div className={fline}>{identity.role}</div>
          <div className={fline}>Ashburn, VA · 2026</div>
          <a
            href={`mailto:${identity.email}`}
            className={css({
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px',
              marginTop: '6px',
              fontSize: '15px',
              fontWeight: 'bold',
              color: 'text',
              borderBottomWidth: '2px',
              borderBottomStyle: 'solid',
              borderBottomColor: 'accent',
            })}
          >
            {identity.email}
          </a>
        </div>
        <div>
          <span className={slab}>On rotation</span>
          <p
            className={css({
              fontSize: '14px',
              letterSpacing: '0.04em',
              color: 'text',
              fontWeight: 'bold',
            })}
          >
            Wet Leg · My Morning Jacket · Radiohead
          </p>
        </div>
        <div>
          <span className={slab}>Footnote</span>
          <blockquote
            className={css({
              margin: '0',
              maxWidth: '50ch',
              fontSize: '15px',
              lineHeight: '1.55',
              color: 'textMuted',
            })}
          >
            If you pick up a starving dog and make him prosperous, he will not bite you. This is the
            principal difference between a dog and a man.
            <cite
              className={css({
                display: 'block',
                marginTop: '10px',
                fontStyle: 'normal',
                fontSize: '12px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'textFaint',
                fontWeight: 'bold',
              })}
            >
              Mark Twain
            </cite>
          </blockquote>
        </div>
      </div>
    </footer>
  )
}

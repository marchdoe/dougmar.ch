import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const footLink = css({
  textStyle: 'xs',
  textTransform: 'lowercase',
  color: 'accent',
  fontWeight: 'medium',
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'center',
})

export function SiteFooter() {
  return (
    <footer
      className={css({
        bg: 'bgAlt',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: '40px',
        paddingBottom: '56px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        textAlign: 'center',
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(18px, 2vw, 24px)',
          letterSpacing: '-0.01em',
          color: 'text',
        })}
      >
        {identity.name} · Aldie, Virginia
      </div>
      <div
        className={css({
          textStyle: 'xs',
          color: 'textMuted',
          marginTop: '14px',
          lineHeight: '1.6',
        })}
      >
        {identity.role}
      </div>
      <div className={css({ textStyle: 'xs', color: 'textMuted', lineHeight: '1.6' })}>
        In rotation: Radiohead, Tobin Sprout, Wet Leg.
      </div>
      <div
        className={css({
          textStyle: 'xs',
          color: 'textFaint',
          marginTop: '6px',
          fontVariantNumeric: 'tabular-nums',
        })}
      >
        SPY 724.75 ▲0.05% · Red Wings 1, Toronto 7
      </div>
      <div
        className={css({
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          columnGap: '22px',
          marginTop: '10px',
        })}
      >
        <a href="/work" className={footLink}>
          work
        </a>
        <a href="/about" className={footLink}>
          about
        </a>
        <a href={`mailto:${identity.email}`} className={footLink}>
          {identity.email}
        </a>
      </div>
    </footer>
  )
}

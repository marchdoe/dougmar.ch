import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const cellHead = css({
  fontFamily: 'body',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: 'wider',
  textStyle: 'sm',
  color: 'textFaint',
  marginBottom: '12px',
})
const big = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'lg',
  color: 'text',
  lineHeight: '1.15',
})
const li = css({ textStyle: 'base', color: 'textMuted', paddingBlock: '3px' })
const footLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  color: 'textFaint',
  _hover: { color: 'accent' },
})

export function FooterStrip() {
  return (
    <footer className={css({ bg: 'bgAlt', color: 'textMuted' })}>
      {/* mockup border olive-700 has no exact semantic token; nearest is `border` */}
      <div
        className={css({
          paddingBlock: 'clamp(44px, 7vw, 120px)',
          paddingInline: '6vw',
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: 'repeat(12, 1fr)' },
          gap: 'clamp(28px, 4vw, 48px)',
          borderTopWidth: '2px',
          borderTopStyle: 'solid',
          borderColor: 'border',
        })}
      >
        <div className={css({ gridColumn: { md: '1 / 4' } })}>
          <div className={cellHead}>Market</div>
          <div className={big}>S&amp;P 500 · 5,998.74</div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              textStyle: 'base',
              color: 'accent',
              marginTop: '6px',
            })}
          >
            ▲ +0.42% today
          </div>
        </div>
        <div className={css({ gridColumn: { md: '4 / 8' } })}>
          <div className={cellHead}>On rotation</div>
          <ul className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
            <li className={li}>Wet Leg</li>
            <li className={li}>Tobin Sprout</li>
            <li className={li}>My Morning Jacket</li>
          </ul>
        </div>
        <div className={css({ gridColumn: { md: '8 / 13' } })}>
          <div className={cellHead}>Noted</div>
          <blockquote
            className={css({
              margin: '0',
              fontFamily: 'display',
              fontStyle: 'italic',
              textStyle: 'base',
              color: 'textMuted',
              lineHeight: '1.5',
              maxWidth: '48ch',
            })}
          >
            “As mortals, we’re ruled by conditions, not by ourselves.”
            <cite
              className={css({
                display: 'block',
                marginTop: '8px',
                fontStyle: 'normal',
                textStyle: 'sm',
                letterSpacing: 'wide',
                textTransform: 'uppercase',
                color: 'textFaint',
              })}
            >
              Bodhidharma
            </cite>
          </blockquote>
        </div>
      </div>
      <div
        className={css({
          paddingBlock: 'clamp(16px, 2vw, 24px)',
          paddingInline: '6vw',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderColor: 'border',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          columnGap: '24px',
          rowGap: '4px',
          justifyContent: 'space-between',
          textStyle: 'sm',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
          color: 'textFaint',
        })}
      >
        <span>{identity.name}</span>
        <span>{identity.role}</span>
        <span>Aldie, Virginia</span>
        <a href="/about" className={footLink}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={footLink}>
          {identity.email}
        </a>
      </div>
    </footer>
  )
}

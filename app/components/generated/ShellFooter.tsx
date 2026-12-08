import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const stampCls = css({
  fontFamily: 'body',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  textStyle: 'xs',
  letterSpacing: 'wider',
  color: 'text',
})

export function ShellFooter() {
  return (
    <footer
      id="contact"
      className={css({
        bg: 'bgAlt',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingBlock: { base: '6', md: '7' },
        paddingInline: { base: '4', md: '6', xl: '8' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: '1fr auto 1fr' },
        alignItems: 'center',
        gap: '4',
        textAlign: 'center',
      })}
    >
      <div className={css({ textAlign: { md: 'left' } })}>
        <div className={stampCls}>{identity.name}</div>
        <div className={css({ textStyle: 'xs', color: 'textMuted', marginTop: '1' })}>
          {identity.role}
        </div>
      </div>
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '1',
          alignItems: 'center',
        })}
      >
        <span
          className={css({
            fontWeight: 'medium',
            textStyle: 'xs',
            letterSpacing: 'normal',
            color: 'textMuted',
          })}
        >
          on rotation: my morning jacket, tobin sprout
        </span>
        {/* accent on bgAlt measured 4.38:1; text ink clears 4.5:1 on this ground */}
        <a
          href={`mailto:${identity.email}`}
          className={css({
            textStyle: 'sm',
            fontWeight: 'bold',
            color: 'text',
            minHeight: '44px',
            display: 'inline-flex',
            alignItems: 'center',
            textDecorationLine: 'underline',
            textDecorationThickness: '2px',
            textUnderlineOffset: '4px',
            textDecorationColor: 'accent',
            _hover: { color: 'text', textDecorationColor: 'text' },
          })}
        >
          {identity.email}
        </a>
      </div>
      <div className={css({ textAlign: { md: 'right' } })}>
        <span className={stampCls}>Ashburn VA · 2026</span>
      </div>
    </footer>
  )
}

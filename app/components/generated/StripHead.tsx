import { css, cx } from '../../../styled-system/css'
import { lbl } from './styles'

export function StripHead({ title, aside }: { title: string; aside: string }) {
  return (
    <div
      className={cx(
        lbl,
        css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '4',
          paddingTop: { base: '44px', xl: '72px' },
          paddingBottom: { base: '14px', xl: '18px' },
          paddingInline: { base: '4px', xl: '0' },
          color: 'textMuted',
        })
      )}
    >
      <h2
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontSize: { base: '28px', xl: '40px' },
          letterSpacing: '0',
          textTransform: 'none',
          color: 'text',
          fontWeight: 'normal',
          lineHeight: '1.1',
        })}
      >
        {title}
      </h2>
      <span>{aside}</span>
    </div>
  )
}

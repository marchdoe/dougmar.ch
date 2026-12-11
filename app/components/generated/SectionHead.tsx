import { css } from '../../../styled-system/css'

export function SectionHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'baseline',
        columnGap: '14px',
        rowGap: '8px',
        marginBottom: '22px',
        flexWrap: 'wrap',
      })}
    >
      <h2
        className={css({
          fontFamily: 'display',
          textTransform: 'uppercase',
          fontSize: 'clamp(20px, 3vw, 30px)',
          letterSpacing: '0.01em',
          lineHeight: 'tight',
          color: 'text',
          fontWeight: 'normal',
        })}
      >
        {title}
      </h2>
      {/* textFaint measured under 4.5:1 on bg and bgAlt; textMuted clears both */}
      <span
        className={css({
          fontSize: 'xs',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: 'wider',
          color: 'textMuted',
        })}
      >
        {sub}
      </span>
    </div>
  )
}

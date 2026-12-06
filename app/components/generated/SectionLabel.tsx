import { css } from '../../../styled-system/css'

export function SectionLabel({ children }: { children: string }) {
  return (
    <div
      className={css({
        fontFamily: 'display',
        fontSize: '2xs',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'accentAlt',
        marginBottom: '24px',
      })}
    >
      {children}
    </div>
  )
}

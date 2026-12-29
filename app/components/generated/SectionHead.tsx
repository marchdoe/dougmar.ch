import { css } from '../../../styled-system/css'

export function SectionHead({ title }: { title: string }) {
  return (
    <h2
      className={css({
        fontFamily: 'display',
        fontWeight: 'bold',
        fontSize: '28px',
        lineHeight: '1.1',
        letterSpacing: '-0.03em',
      })}
    >
      {title}
    </h2>
  )
}

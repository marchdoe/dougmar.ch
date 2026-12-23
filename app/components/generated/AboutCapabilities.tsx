import { css } from '../../../styled-system/css'
import { Label } from './Label'

export function AboutCapabilities({ items }: { items: string[] }) {
  return (
    <section
      className={css({
        marginTop: '6',
        bg: 'surface',
        border: '1px solid',
        borderColor: 'borderStrong',
        paddingBlock: '4',
        paddingInline: '4',
      })}
    >
      <Label block className={css({ color: 'text', marginBottom: '2' })}>
        Capabilities
      </Label>
      <ul
        className={css({
          listStyle: 'none',
          columns: { base: 1, md: 2, xl: 3 },
          columnGap: '24px',
        })}
      >
        {items.map((c) => (
          <li
            key={c}
            className={css({
              textStyle: 'sm',
              color: 'textMuted',
              lineHeight: '1.3',
              paddingBlock: '6px',
              borderBottom: '1px solid',
              borderBottomColor: 'border',
              breakInside: 'avoid',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  )
}

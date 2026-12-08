import { css } from '../../../styled-system/css'
import type { Project } from '../../content/projects'

type Props = { title: string; items: Project[] }

const rowCls = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  columnGap: '5',
  rowGap: '2',
  paddingBlock: '4',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  minHeight: '44px',
  color: 'text',
  _hover: { color: 'accent' },
})

export function WorkList({ title, items }: Props) {
  return (
    <div>
      <h3
        className={css({
          fontFamily: 'body',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textStyle: 'xs',
          letterSpacing: 'widest',
          color: 'textMuted',
          marginBottom: '2',
          paddingTop: '5',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })}
      >
        {title}
      </h3>
      <div>
        {items.map((p) => (
          <a key={p.slug} href={`/work/${p.slug}`} className={rowCls}>
            {/* mockup sets list titles at 34px wide, under the 94px quote */}
            <span
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                textStyle: 'xl',
                fontSize: { md: '34px' },
                lineHeight: 'tight',
                color: 'inherit',
              })}
            >
              {p.title}
            </span>
            <span
              className={css({
                fontWeight: 'bold',
                textTransform: 'uppercase',
                textStyle: 'xs',
                letterSpacing: 'wide',
                color: 'textMuted',
                whiteSpace: 'nowrap',
              })}
            >
              {p.type} · {p.year}
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

import { css } from '../../../styled-system/css'
import type { AnswerRow } from './answerKey'

export function WorkRow({ row }: { row: AnswerRow }) {
  const { project, at } = row
  const meta = [project.type, String(project.year)].filter(Boolean).join(', ')
  return (
    <li
      className={css({ borderBottom: '1px solid', borderBottomColor: 'border', fontSize: '14px' })}
    >
      <a
        href={`/work/${project.slug}`}
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '48px minmax(0, 1fr)', xl: 'minmax(0, 1fr)' },
          alignItems: 'baseline',
          columnGap: '8px',
          rowGap: { base: '2px', xl: '6px' },
          paddingTop: { base: '14px', xl: '18px' },
          paddingBottom: { base: '12px', xl: '22px' },
          minHeight: '56px',
        })}
      >
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariationSettings: "'wdth' 100",
            fontSize: '14px',
            color: 'accent',
            letterSpacing: '0.02em',
          })}
        >
          {at}
        </span>
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariationSettings: "'wdth' 112",
            fontSize: { base: '26px', xl: '36px' },
            lineHeight: '1.05',
            letterSpacing: '-0.015em',
            color: 'text',
            'a:hover &': { color: 'accent' },
          })}
        >
          {project.title}
        </span>
        <span
          className={css({
            gridColumn: { base: '2', xl: 'auto' },
            fontSize: '14px',
            color: 'textMuted',
          })}
        >
          {meta}
        </span>
      </a>
    </li>
  )
}

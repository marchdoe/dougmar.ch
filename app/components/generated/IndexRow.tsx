import { css } from '../../../styled-system/css'
import type { Project } from './fields'

export function IndexRow({ project, href }: { project: Project; href: string }) {
  return (
    <a
      href={href}
      className={css({
        display: 'grid',
        gridTemplateAreas: '"type year" "title title"',
        gridTemplateColumns: '1fr auto',
        alignItems: 'baseline',
        columnGap: '4',
        rowGap: '2',
        paddingBlock: 'clamp(18px, 2.2vw, 26px)',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
        color: 'text',
        _hover: { color: 'accentAlt' },
      })}
    >
      <span
        className={css({
          gridArea: 'type',
          textStyle: 'sm',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'textFaint',
        })}
      >
        {project.type}
      </span>
      <span
        className={css({
          gridArea: 'title',
          fontFamily: 'display',
          fontSize: 'clamp(32px, 3.6vw, 52px)',
          fontWeight: 'normal',
          lineHeight: '0.95',
          letterSpacing: '0.005em',
          whiteSpace: 'nowrap',
          minWidth: '0',
        })}
      >
        {project.title}
      </span>
      <span
        className={css({
          gridArea: 'year',
          fontFamily: 'display',
          textStyle: 'md',
          color: 'textMuted',
          justifySelf: 'end',
        })}
      >
        {project.year}
      </span>
    </a>
  )
}

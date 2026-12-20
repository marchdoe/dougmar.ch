import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr auto', sm: '56px 1fr 180px 90px', lg: '96px 1fr 240px 140px' },
  columnGap: '12px',
  alignItems: 'baseline',
  paddingTop: { base: '16px', sm: '20px', lg: '26px' },
  paddingBottom: { base: '18px', sm: '20px', lg: '24px' },
  borderBottom: '1px solid',
  borderBottomColor: 'fieldBorder',
  textDecoration: 'none',
  minHeight: '44px',
  color: 'fieldInk',
  _hover: { color: 'fieldInk' },
})

export function WorkRow({ project, index }: { project: Project; index: number }) {
  return (
    <li>
      <a href={`/work/${project.slug}`} className={`group ${row}`}>
        <span
          className={css({
            display: { base: 'none', sm: 'block' },
            fontSize: '14px',
            fontWeight: '600',
            color: 'fieldInkMuted',
            letterSpacing: '0.08em',
          })}
        >
          {String(index).padStart(2, '0')}
        </span>
        <span
          className={css({
            gridRow: { base: '1', sm: 'auto' },
            gridColumn: { base: '1', sm: 'auto' },
            fontFamily: 'display',
            fontWeight: 'normal',
            fontSize: { base: '34px', sm: '40px', lg: '64px' },
            lineHeight: { base: '1.05', lg: '1' },
            letterSpacing: '-0.01em',
            _groupHover: {
              textDecoration: 'underline',
              textDecorationThickness: '2px',
              textUnderlineOffset: '6px',
            },
          })}
        >
          {project.title}
        </span>
        <span
          className={css({
            gridRow: { base: '2', sm: 'auto' },
            gridColumn: { base: '1 / -1', sm: 'auto' },
            marginTop: { base: '4px', sm: '0' },
            fontSize: '14px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: '600',
            color: 'fieldInkMuted',
          })}
        >
          {project.type}
        </span>
        <span
          className={css({
            gridRow: { base: '1', sm: 'auto' },
            gridColumn: { base: '2', sm: 'auto' },
            textAlign: { sm: 'right' },
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: { base: '26px', lg: '40px' },
            fontVariantNumeric: 'tabular-nums',
            color: 'fieldInk',
          })}
        >
          {project.year}
        </span>
      </a>
    </li>
  )
}

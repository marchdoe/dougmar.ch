import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { BrandLockup } from '../BrandLockup'

type CaseProject = (typeof projects)[number]

function field(project: object, key: string): string {
  const value = (project as Record<string, unknown>)[key]
  return typeof value === 'string' ? value : ''
}

export function CaseHero({ project }: { project: CaseProject }) {
  const meta = [
    { label: 'Year', value: String(project.year) },
    { label: 'Type', value: project.type },
    { label: 'Role', value: field(project, 'role') },
    { label: 'Timeline', value: field(project, 'timeline') },
    { label: 'Status', value: field(project, 'status') },
  ].filter((item) => item.value !== '')
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        paddingTop: { base: '40px', lg: '96px' },
        paddingBottom: { base: '56px', lg: '96px' },
        paddingInline: { base: '28px', lg: '6vw' },
      })}
    >
      <BrandLockup variant="stacked-md" mode="original" />
      <div
        className={css({
          marginTop: { base: '48px', lg: '80px' },
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '1fr 320px' },
          columnGap: '5vw',
          rowGap: '32px',
          alignItems: 'end',
        })}
      >
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: 'clamp(44px, 7.5vw, 108px)',
            lineHeight: '1',
            letterSpacing: '-0.012em',
            color: { base: 'text', _light: 'field' },
            minWidth: '0',
          })}
        >
          {project.title}
        </h1>
        <dl
          className={css({
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'borderStrong',
          })}
        >
          {meta.map((item) => (
            <div
              key={item.label}
              className={css({
                display: 'flex',
                justifyContent: 'space-between',
                gap: '16px',
                paddingBlock: '8px',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'border',
              })}
            >
              <dt
                className={css({ fontSize: '13px', color: 'textFaint', letterSpacing: '0.04em' })}
              >
                {item.label}
              </dt>
              <dd className={css({ fontSize: '15px', color: 'text', textAlign: 'right' })}>
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

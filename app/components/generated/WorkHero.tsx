import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { FoldedNav } from './FoldedNav'

type Project = (typeof projects)[number]
type Fact = { label: string; value: string | undefined }

const DASH = /\s*[\u2013\u2014]\s*/g

function clean(v: string | undefined): string | undefined {
  return v ? v.replace(DASH, ' to ') : undefined
}

function extra(p: Project, key: string): string | undefined {
  const v: unknown = (p as unknown as Record<string, unknown>)[key]
  return typeof v === 'string' && v !== '' ? v : undefined
}

export function WorkHero({ project }: { project: Project }) {
  const facts: Fact[] = [
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: clean(project.role) },
    { label: 'Timeline', value: clean(extra(project, 'timeline')) },
    { label: 'Status', value: clean(extra(project, 'status')) },
  ]
  const shown = facts.filter((f): f is { label: string; value: string } => Boolean(f.value))
  return (
    <section
      className={css({
        bg: 'surface',
        color: 'text',
        paddingInline: '6vw',
        paddingTop: 'clamp(20px, 3vw, 34px)',
        paddingBottom: 'clamp(24px, 3.4vw, 40px)',
        display: 'flex',
        flexDirection: 'column',
        rowGap: 'clamp(16px, 2vw, 24px)',
      })}
    >
      <FoldedNav />
      <div
        className={css({
          bg: 'bg',
          color: 'text',
          paddingBlock: 'clamp(24px, 4vw, 64px)',
          paddingInline: 'clamp(20px, 4vw, 56px)',
          display: { base: 'block', md: 'grid' },
          gridTemplateColumns: { md: 'repeat(12, 1fr)' },
          columnGap: { md: 'clamp(16px, 2vw, 32px)' },
          alignItems: 'end',
        })}
      >
        <h1
          className={css({
            gridColumn: { md: '1 / 9' },
            fontFamily: 'display',
            fontWeight: 'normal',
            textTransform: 'uppercase',
            fontSize: { base: 'clamp(2rem, 8.5vw, 128px)', md: 'clamp(2rem, 6.4vw, 104px)' },
            lineHeight: '0.92',
            color: 'text',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {project.title}
        </h1>
        <dl
          className={css({
            gridColumn: { md: '9 / 13' },
            margin: '0',
            marginTop: { base: '20px', md: '0' },
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            columnGap: '16px',
            rowGap: '6px',
            textStyle: 'sm',
          })}
        >
          {shown.map((f) => (
            <div key={f.label} className={css({ display: 'contents' })}>
              <dt
                className={css({
                  fontVariant: 'small-caps',
                  textTransform: 'lowercase',
                  letterSpacing: 'wider',
                  color: 'textMuted',
                })}
              >
                {f.label}
              </dt>
              <dd
                className={css({
                  margin: '0',
                  color: 'text',
                  textTransform: 'uppercase',
                  letterSpacing: 'wide',
                })}
              >
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

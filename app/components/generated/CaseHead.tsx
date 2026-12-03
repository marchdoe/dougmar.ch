import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { Plate } from './Plate'

type CaseProject = (typeof projects)[number] & { timeline?: string; status?: string }
type Client = NonNullable<CaseProject['clients']>[number]

function ClientMark({ client }: { client: Client }) {
  return client.logo ? (
    <img
      src={client.logo}
      alt={client.name}
      className={css({ height: '28px', width: 'auto', display: 'block' })}
    />
  ) : (
    <span className={css({ textStyle: 'sm', color: 'textMuted' })}>{client.name}</span>
  )
}

export function CaseHead({ project }: { project: CaseProject }) {
  const n = projects.findIndex((p) => p.slug === project.slug) + 1
  const meta = [
    { k: 'Type', v: project.type },
    { k: 'Year', v: String(project.year) },
    { k: 'Role', v: project.role },
    { k: 'Timeline', v: project.timeline },
    { k: 'Status', v: project.status },
  ].filter((m) => Boolean(m.v))
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: 'clamp(40px, 7vh, 88px)',
        paddingBottom: 'clamp(40px, 8vh, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <Plate label={`Specimen No. ${String(n).padStart(2, '0')}`} attribution={project.type}>
        <h1
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'normal',
            fontSize: 'clamp(36px, 8vw, 96px)',
            lineHeight: '1.02',
            letterSpacing: '-0.01em',
            textAlign: 'center',
            color: 'text',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {project.title}
        </h1>
        <dl
          className={css({
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            columnGap: '6',
            rowGap: '3',
            marginTop: '6',
            marginBottom: '0',
          })}
        >
          {meta.map((m) => (
            <div key={m.k} className={css({ display: 'flex', flexDirection: 'column', gap: '1' })}>
              <dt
                className={css({
                  textStyle: '2xs',
                  fontWeight: 'bold',
                  letterSpacing: 'wider',
                  textTransform: 'uppercase',
                  color: 'textFaint',
                })}
              >
                {m.k}
              </dt>
              <dd className={css({ margin: '0', textStyle: 'sm', color: 'text' })}>{m.v}</dd>
            </div>
          ))}
        </dl>
        <div
          className={css({
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '5',
            marginTop: '5',
          })}
        >
          {(project.clients ?? []).map((c) => (
            <ClientMark key={c.name} client={c} />
          ))}
        </div>
      </Plate>
    </section>
  )
}

import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { type ClientItem, type WorkItem, joinParts } from './shared'

function ClientNames({ clients }: { clients: ClientItem[] }) {
  if (clients.length === 0) return null
  return (
    <div
      className={css({
        marginTop: { base: '22px', xl: '44px' },
        borderTop: '2px solid',
        borderTopColor: 'borderStrong',
        paddingTop: '8px',
      })}
    >
      <Label block>Clients</Label>
      <ul
        className={css({
          listStyle: 'none',
          marginTop: '6px',
          columns: { base: 2, md: 3 },
          columnGap: '24px',
        })}
      >
        {clients.map((c) => (
          <li
            key={c.name}
            className={css({
              textStyle: 'sm',
              color: 'textMuted',
              lineHeight: '1.3',
              paddingBlock: '5px',
              borderBottom: '1px solid',
              borderBottomColor: 'border',
              breakInside: 'avoid',
            })}
          >
            {c.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FeaturedStory({ project }: { project: WorkItem }) {
  const kicker = joinParts([project.role ?? project.type, String(project.year)])
  return (
    <a
      href={`/work/${project.slug}`}
      className={css({
        display: 'block',
        paddingTop: { base: '18px', xl: '22px' },
        paddingBottom: { base: '20px', xl: '26px' },
        borderBottomWidth: { base: '1px', xl: '0' },
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
        gridColumn: { md: '1 / -1', xl: '1 / span 6' },
        gridRow: { xl: 'span 3' },
        borderRightWidth: { base: '0', xl: '1px' },
        borderRightStyle: 'solid',
        borderRightColor: 'borderStrong',
        paddingRight: { base: '0', xl: '36px' },
        minWidth: '0',
        '&:hover h3': { color: 'accent' },
      })}
    >
      <Label red block className={css({ marginBottom: '6px' })}>
        {kicker}
      </Label>
      {/* mockup sets 150px at desktop; 112px keeps the title inside its six columns */}
      <h3
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '3xl', xl: '112px' },
          lineHeight: '0.92',
          letterSpacing: 'tight',
        })}
      >
        {project.title}
      </h3>
      <ClientNames clients={project.clients ?? []} />
      <span
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '10px',
          fontWeight: 'bold',
          textStyle: 'sm',
          borderBottom: '2px solid',
          borderBottomColor: 'accent',
        })}
      >
        Read the case
      </span>
    </a>
  )
}

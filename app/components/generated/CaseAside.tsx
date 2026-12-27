import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { LeafFace } from './LeafFace'

type Project = (typeof projects)[number]

const aside = css({
  display: 'flex',
  flexDirection: { base: 'column', sm: 'row-reverse', lg: 'column' },
  justifyContent: { sm: 'space-between', lg: 'flex-start' },
  columnGap: '48px',
  minWidth: '0',
  gridColumn: { lg: '2' },
  gridRow: { lg: '1' },
})

// Below lg the wire climbs past the 64px nav row to reach the beam.
const hanger = css({
  flexShrink: '0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  alignSelf: { base: 'flex-end', sm: 'flex-start', lg: 'center' },
  width: { base: '240px', sm: '300px', lg: '100%' },
  maxWidth: '480px',
  marginTop: { base: '-64px', lg: '0' },
})

const wire = css({
  width: '2px',
  height: { base: '104px', lg: '88px' },
  bg: 'borderStrong',
})

const leaf = css({
  position: 'relative',
  width: '100%',
  aspectRatio: '200 / 110',
  marginTop: '-6px',
  containerType: 'inline-size',
  '& b': { fontSize: '17cqw' },
  '& span': { fontSize: 'max(12px, 5.5cqw)' },
})

// From lg the details stay beside the text while it scrolls; the leaf stays on its wire.
const details = css({
  flex: { sm: '1', lg: 'none' },
  minWidth: '0',
  marginTop: { base: '40px', sm: '32px', lg: '64px' },
  position: { lg: 'sticky' },
  top: { lg: '48px' },
})

const fact = css({
  borderTop: '2px solid',
  borderTopColor: 'borderStrong',
  paddingTop: '12px',
  minWidth: '0',
})

function Facts({ project }: { project: Project }) {
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
    { label: 'Stack', value: project.stack?.join(', ') },
  ].filter((item) => item.value)
  return (
    <dl
      className={css({
        margin: '0',
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'repeat(2, minmax(0, 1fr))' },
        columnGap: '32px',
        rowGap: '24px',
      })}
    >
      {facts.map((item) => (
        <div key={item.label} className={fact}>
          <dt className={css({ textStyle: 'base', color: 'textMuted' })}>{item.label}</dt>
          <dd className={css({ textStyle: 'base', fontWeight: 'bold', margin: '0' })}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Outbound({ project }: { project: Project }) {
  const links = [
    { label: `Visit ${project.title}`, url: project.liveUrl ?? project.externalUrl },
    { label: 'Source on GitHub', url: project.githubUrl },
  ]
  return (
    <div className={css({ marginTop: '24px' })}>
      {links.map((link) =>
        link.url ? (
          <a
            key={link.label}
            href={link.url}
            className={css({
              display: 'flex',
              alignItems: 'center',
              width: 'fit-content',
              minHeight: '44px',
              textStyle: 'lg',
              fontFamily: 'display',
              fontWeight: 'bold',
              textDecoration: 'underline',
              textDecorationThickness: '0.08em',
              textUnderlineOffset: '0.18em',
            })}
          >
            {link.label}
          </a>
        ) : null
      )}
    </div>
  )
}

export function CaseAside({ project }: { project: Project }) {
  return (
    <aside className={aside}>
      <div className={hanger}>
        <span aria-hidden="true" className={wire} />
        <div className={leaf}>
          <LeafFace project={project} />
        </div>
      </div>
      <div className={details}>
        <Facts project={project} />
        <Outbound project={project} />
      </div>
    </aside>
  )
}

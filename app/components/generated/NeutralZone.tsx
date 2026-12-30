import { css, cx } from '../../../styled-system/css'
import { featuredProject, type projects } from '../../content/projects'
import { ProjectLabel } from './ProjectLabel'

type Project = (typeof projects)[number]

const conditions = ['Wed 30 Dec 2026', '35.5°F, clear']

const pair = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr) minmax(0, 1fr)', xl: '34% 34%' },
  justifyContent: { base: 'normal', xl: 'space-between' },
  marginTop: '0px',
  marginBottom: '0px',
  paddingInline: { base: '10px', xl: '2.2vw' },
  position: { base: 'static', xl: 'absolute' },
  left: '0',
  right: '0',
  zIndex: '1',
  listStyle: 'none',
  pointerEvents: { base: 'auto', xl: 'none' },
})

const spot = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  gap: '6px',
  pointerEvents: 'auto',
  _before: {
    content: '""',
    width: { base: '22px', xl: '44px' },
    height: { base: '22px', xl: '44px' },
    borderRadius: 'full',
    bg: 'accent',
    marginBottom: { base: '2px', xl: '6px' },
  },
})

const day = css({
  fontFamily: 'display',
  fontSize: { base: '20px', sm: '28px', xl: '32px' },
  lineHeight: '1.08',
  color: 'textMuted',
})

const centre = css({
  position: { base: 'relative', xl: 'absolute' },
  inset: { base: 'auto', xl: '0' },
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: { base: '26px', xl: '0px' },
  marginBottom: { base: '32px', xl: '0px' },
  _before: {
    content: '""',
    position: 'absolute',
    left: '0',
    right: '0',
    top: '50%',
    height: { base: '18px', xl: '40px' },
    marginTop: { base: '-9px', xl: '-20px' },
    bg: 'accent',
  },
})

const disc = css({
  boxSizing: 'border-box',
  position: 'relative',
  width: { base: '290px', sm: '420px', xl: 'clamp(444px, 37vw, 530px)' },
  height: { base: '290px', sm: '420px', xl: 'clamp(444px, 37vw, 530px)' },
  borderRadius: 'full',
  bg: 'accent',
  color: 'accentText',
  borderWidth: { base: '9px', xl: '16px' },
  borderStyle: 'solid',
  borderColor: 'bg',
  outlineWidth: { base: '9px', xl: '18px' },
  outlineStyle: 'solid',
  outlineColor: 'borderStrong',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '4px',
  '&:hover': { bg: 'accentAlt' },
  '&:focus-visible': { outlineColor: 'text' },
})

// Sized to the disc, not the ramp: 100px at 1440, and small enough at 360 that the
// whole word stays on the red with a margin.
const discName = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: 'clamp(52px, calc(36px + 4.45vw), 100px)',
  lineHeight: '1.08',
  whiteSpace: 'nowrap',
})

function CentreIce({ project }: { project: Project }) {
  return (
    <a className={disc} href={`/work/${project.slug}`}>
      <span className={discName}>{project.title}</span>
      <span
        className={css({
          fontSize: { base: '16px', xl: '18px' },
          fontWeight: '600',
          lineHeight: '1.35',
        })}
      >
        {`${project.type}, ${project.year}`}
      </span>
    </a>
  )
}

export function NeutralZone({ spots }: { spots: Project[] }) {
  return (
    <section
      aria-label="Work"
      className={css({
        position: 'relative',
        paddingTop: { base: '28px', xl: '0px' },
        paddingBottom: { base: '32px', xl: '0px' },
        height: { base: 'auto', xl: '760px' },
      })}
    >
      <div className={cx(pair, css({ top: { base: 'auto', xl: '48px' } }))}>
        {conditions.map((condition) => (
          <div key={condition} className={cx(spot, day)}>
            {condition}
          </div>
        ))}
      </div>
      <div className={centre}>
        {featuredProject ? <CentreIce project={featuredProject} /> : null}
      </div>
      <ul className={cx(pair, css({ bottom: { base: 'auto', xl: '56px' } }))}>
        {spots.map((project) => (
          <li key={project.slug}>
            <a className={spot} href={`/work/${project.slug}`}>
              <ProjectLabel project={project} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

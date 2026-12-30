import { css, cx } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Net } from './Net'
import { ProjectLabel } from './ProjectLabel'
import { RingMarks, ringClass } from './Ring'

type Project = (typeof projects)[number]

const rings = css({
  '--ring': {
    base: '222px',
    sm: 'min(42vw, 460px)',
    xl: 'clamp(427px, 35.6vw, 512px)',
  },
  '--ey': { base: '54px', sm: '64px', xl: '84px' },
  listStyle: 'none',
  marginTop: '0px',
  marginBottom: '0px',
  display: 'flex',
  flexDirection: { base: 'column', sm: 'row' },
  justifyContent: { base: 'flex-start', sm: 'space-between' },
  paddingInline: { base: '14px', sm: '24px', xl: 'clamp(52px, 4.7vw, 68px)' },
  '& > li:nth-child(2)': {
    alignSelf: { base: 'flex-end', sm: 'auto' },
    marginTop: { base: '-22px', sm: '0px' },
  },
})

const goals = css({
  position: { base: 'absolute', sm: 'static', xl: 'absolute' },
  top: { base: '48px', xl: '190px' },
  right: { base: '14px', xl: 'auto' },
  left: { base: 'auto', xl: '50%' },
  transform: { base: 'none', xl: 'translateX(-50%)' },
  width: { base: '92px', sm: 'auto', xl: '180px' },
  marginTop: { base: '0px', sm: '20px', xl: '0px' },
  textAlign: { base: 'right', sm: 'center' },
})

const crease = css({
  boxSizing: 'border-box',
  width: { base: '136px', xl: '268px' },
  height: { base: '70px', xl: '124px' },
  marginInline: 'auto',
  marginTop: { base: '16px', xl: '-90px' },
  bg: 'surface',
  borderStyle: 'solid',
  borderColor: 'accent',
  borderTopWidth: { base: '5px', xl: '8px' },
  borderLeftWidth: { base: '5px', xl: '8px' },
  borderRightWidth: { base: '5px', xl: '8px' },
  borderBottomWidth: '0px',
  borderTopLeftRadius: { base: '68px', xl: '130px' },
  borderTopRightRadius: { base: '68px', xl: '130px' },
})

const behindNet = css({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  columnGap: { base: '0px', xl: '260px' },
  paddingTop: { base: '88px', sm: '104px', xl: '34px' },
  paddingInline: { base: '22px', sm: '60px', xl: 'clamp(80px, 9vw, 130px)' },
  paddingBottom: { base: '32px', sm: '48px', xl: '64px' },
  _before: {
    content: '""',
    position: 'absolute',
    left: { base: '0', xl: '18px' },
    right: { base: '0', xl: '18px' },
    top: { base: '-3px', xl: '-4px' },
    height: { base: '6px', xl: '8px' },
    bg: 'accent',
  },
})

function OtherScore() {
  return (
    <div className={goals}>
      <div
        className={css({
          fontFamily: 'display',
          fontSize: { base: '48px', sm: '88px', xl: 'clamp(96px, 8.4vw, 120px)' },
          lineHeight: '1.1',
          color: 'accent',
        })}
      >
        4
      </div>
      <div
        className={css({
          fontSize: { base: '14px', xl: '16px' },
          fontWeight: '600',
          lineHeight: '1.35',
          color: 'textMuted',
        })}
      >
        Red Wings goals
      </div>
    </div>
  )
}

export function FarEnd({ circles, corners }: { circles: Project[]; corners: Project[] }) {
  return (
    <section
      aria-label="More work"
      className={css({ position: 'relative', paddingTop: { base: '36px', xl: '64px' } })}
    >
      <ul className={rings}>
        {circles.map((project) => (
          <li key={project.slug}>
            <a
              href={`/work/${project.slug}`}
              className={cx(ringClass, css({ gap: { base: '2px', xl: '8px' } }))}
            >
              <RingMarks>
                <ProjectLabel project={project} />
              </RingMarks>
            </a>
          </li>
        ))}
      </ul>
      <OtherScore />
      <div aria-hidden="true" className={crease} />
      <div className={behindNet}>
        <Net end="far" />
        {corners.map((project) => (
          <a
            key={project.slug}
            href={`/work/${project.slug}`}
            className={css({ display: 'block', minHeight: '48px', textAlign: 'center' })}
          >
            <ProjectLabel project={project} byNet />
          </a>
        ))}
      </div>
    </section>
  )
}

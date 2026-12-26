import { css, cx } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { TrailSymbol } from './TrailSymbol'

type Project = (typeof projects)[number]

// Each project sits on its own leg of the trail. Positions are the map's.
const legs: Record<string, string> = {
  'dougmar-ch': css({
    left: { base: '10.56%', xl: '64.44%' },
    top: { base: '35.12%', xl: '32.73%' },
    transform: {
      base: 'translateY(-50%) rotate(12deg)',
      xl: 'translateY(-50%) rotate(28deg)',
    },
  }),
  fishsticks: css({
    left: { base: '12.2%', xl: '25.97%' },
    top: { base: '48.53%', xl: '53.52%' },
    transform: {
      base: 'translateY(-50%) rotate(-12deg)',
      xl: 'translateY(-50%) rotate(-28deg)',
    },
  }),
  '15th-club': css({
    left: { base: '10.56%', xl: '64.44%' },
    top: { base: '52.79%', xl: '45.65%' },
    transform: {
      base: 'translateY(-50%) rotate(12deg)',
      xl: 'translateY(-50%) rotate(28deg)',
    },
  }),
  teeturn: css({
    left: { base: '12.2%', xl: '64.44%' },
    top: { base: '66.2%', xl: '58.57%' },
    transform: {
      base: 'translateY(-50%) rotate(-12deg)',
      xl: 'translateY(-50%) rotate(28deg)',
    },
  }),
  spaceman: css({
    left: { base: '10.56%', xl: '18.19%' },
    top: { base: '70.47%', xl: '67.83%' },
    transform: {
      base: 'translateY(-50%) rotate(12deg)',
      xl: 'translateY(-50%) rotate(-28deg)',
    },
  }),
  politweets: css({
    left: { base: '12.2%', xl: '20.42%' },
    top: { base: '83.88%', xl: '84.01%' },
    transform: {
      base: 'translateY(-50%) rotate(-12deg)',
      xl: 'translateY(-50%) rotate(-28deg)',
    },
  }),
  twittertale: css({
    left: { base: '10.56%', xl: '63.75%' },
    top: { base: '88.14%', xl: '71.37%' },
    transform: {
      base: 'translateY(-50%) rotate(12deg)',
      xl: 'translateY(-50%) rotate(28deg)',
    },
  }),
}

const run = css({
  position: 'absolute',
  transformOrigin: 'left center',
  whiteSpace: 'nowrap',
})

const link = css({
  display: 'grid',
  gridTemplateColumns: { base: 'auto auto', xl: 'auto auto auto' },
  alignItems: 'center',
  columnGap: { base: '10px', sm: '16px' },
  minHeight: { base: '48px', xl: '64px' },
  paddingInline: '4px',
  color: 'fieldInk',
  _hover: { color: 'fieldInkMuted' },
})

const symbolBase = css({ width: 'auto', gridRow: { base: '1 / 3', xl: 'auto' } })
const symbolRun = css({ height: { base: '24px', sm: '36px', xl: '40px' } })
const symbolWide = css({ height: { base: '24px', sm: '36px', xl: '52px' } })

// Raised one step so the label's ground never trims a descender.
const nameBase = css({
  position: 'relative',
  zIndex: 1,
  fontFamily: 'display',
  fontWeight: 'normal',
  lineHeight: '1',
  alignSelf: { base: 'end', xl: 'center' },
})
const nameRun = css({
  fontSize: { base: '28px', sm: '40px', xl: 'clamp(46px, 3.61vw, 52px)' },
})
const nameWide = css({
  fontSize: { base: '28px', sm: '40px', xl: 'clamp(67px, 5.28vw, 76px)' },
})

// The label carries its own snow, cut to the width of its text so it stays
// inside the run drawn beneath it.
const meta = css({
  fontSize: { base: '14px', sm: '18px' },
  lineHeight: { base: '1.25', xl: '1.2' },
  fontWeight: '500',
  color: 'fieldInkMuted',
  bg: 'field',
  justifySelf: 'start',
  alignSelf: { base: 'start', xl: 'center' },
})
const metaPart = css({ display: { base: 'inline', xl: 'block' } })
const metaComma = css({ display: { base: 'inline', xl: 'none' } })

// Only the Spaceman leg is cut wide enough for the larger setting.
const WIDE_RUN = 'spaceman'

function Run({ project }: { project: Project }) {
  const wide = project.slug === WIDE_RUN
  return (
    <li className={cx(run, legs[project.slug])}>
      <a href={`/work/${project.slug}`} className={link}>
        <TrailSymbol
          type={project.type}
          className={cx(symbolBase, wide ? symbolWide : symbolRun)}
        />
        <span className={cx(nameBase, wide ? nameWide : nameRun)}>{project.title}</span>
        <span className={meta}>
          <span className={metaPart}>{project.type}</span>
          <span className={metaComma}>, </span>
          <span className={metaPart}>{project.year}</span>
        </span>
      </a>
    </li>
  )
}

export function Runs() {
  return (
    <ol
      className={css({
        position: 'absolute',
        inset: '0',
        margin: '0',
        padding: '0',
        listStyle: 'none',
      })}
    >
      {projects.map((project) => (
        <Run key={project.slug} project={project} />
      ))}
    </ol>
  )
}

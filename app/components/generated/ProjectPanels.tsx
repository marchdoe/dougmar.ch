import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'

type Panel = { slug: string; big: boolean; stacked: boolean; place: string }

/* One entry per canopy panel, clockwise from the front left. */
const panels: Panel[] = [
  {
    slug: 'spaceman',
    big: true,
    stacked: true,
    place: css({
      color: 'fieldInk',
      left: { base: '16.6%', md: '25.9%' },
      top: { base: '60.8%', md: '70%' },
    }),
  },
  {
    slug: 'fishsticks',
    big: true,
    stacked: false,
    place: css({
      color: 'text',
      left: { base: '17.8%', md: '18.3%' },
      top: { base: '39.6%', md: '47.8%' },
    }),
  },
  {
    slug: '15th-club',
    big: false,
    stacked: false,
    place: css({
      color: 'fieldInk',
      left: { base: '21.8%', md: '31.5%' },
      top: { base: '24.8%', md: '26.6%' },
    }),
  },
  {
    slug: 'dougmar-ch',
    big: false,
    stacked: false,
    place: css({
      color: 'text',
      left: { base: '45.6%', md: '45%' },
      top: { base: '17%', md: '18.4%' },
    }),
  },
  {
    slug: 'teeturn',
    big: false,
    stacked: false,
    place: css({
      color: 'fieldInk',
      left: { base: '73.6%', md: '69.6%' },
      top: { base: '22%', md: '17.2%' },
    }),
  },
  {
    slug: 'politweets',
    big: true,
    stacked: true,
    place: css({
      color: 'text',
      left: { base: '80.4%', md: '80.6%' },
      top: { base: '39.6%', md: '33.6%' },
    }),
  },
  {
    slug: 'twittertale',
    big: true,
    stacked: true,
    place: css({
      color: 'fieldInk',
      left: { base: '82.2%', md: '77.4%' },
      top: { base: '62.4%', md: '55.6%' },
    }),
  },
]

const item = css({
  position: 'absolute',
  transform: 'translate(-50%, -50%)',
  width: 'max-content',
  fontSize: '14px',
  lineHeight: '1.2',
  textAlign: 'center',
})

const link = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minHeight: '48px',
  minWidth: '48px',
  '&:hover [data-title]': { textDecoration: 'underline' },
})

const titleBase = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1.1',
  letterSpacing: '-0.03em',
})
const titleBig = css({ fontSize: { base: '20px', md: 'max(22px, 3.333cqw)' } })
const titleSmall = css({ fontSize: { base: '20px', md: 'max(20px, 2.778cqw)' } })

const meta = css({
  fontSize: { base: '13px', md: 'max(13px, 1.18cqw)' },
  lineHeight: '1.2',
  marginTop: { base: '3px', md: '4px' },
})
const partStacked = css({ display: { base: 'block', md: 'inline' } })
const commaStacked = css({ display: { base: 'none', md: 'inline' } })
const inline = css({ display: 'inline' })

function PanelLink({ panel }: { panel: Panel }) {
  const project = projects.find((candidate) => candidate.slug === panel.slug)
  if (!project) return null
  const part = panel.stacked ? partStacked : inline
  return (
    <li className={`${item} ${panel.place}`}>
      <a href={`/work/${project.slug}`} className={link}>
        <span data-title="" className={`${titleBase} ${panel.big ? titleBig : titleSmall}`}>
          {project.title}
        </span>
        <span className={meta}>
          <span className={part}>{project.type}</span>
          <span className={panel.stacked ? commaStacked : inline}>, </span>
          <span className={part}>{project.year}</span>
        </span>
      </a>
    </li>
  )
}

export function ProjectPanels() {
  return (
    <ul className={css({ listStyle: 'none' })}>
      {panels.map((panel) => (
        <PanelLink key={panel.slug} panel={panel} />
      ))}
    </ul>
  )
}

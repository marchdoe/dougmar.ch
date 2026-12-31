import type { CSSProperties } from 'react'
import { css, cva } from '../../../styled-system/css'
import { projects } from '../../content/projects'

type Hang = 'line' | 'newest' | 'under' | 'ink' | 'inkUnder'

// Column at 1280 and up, and how the title hangs from the line of its year.
const SLOTS: Record<string, { col: number; hang: Hang }> = {
  'dougmar-ch': { col: 2, hang: 'newest' },
  fishsticks: { col: 0, hang: 'line' },
  '15th-club': { col: 1, hang: 'under' },
  teeturn: { col: 1, hang: 'line' },
  spaceman: { col: 0, hang: 'line' },
  politweets: { col: 0, hang: 'ink' },
  twittertale: { col: 1, hang: 'inkUnder' },
}

const DEFAULT_SLOT: { col: number; hang: Hang } = { col: 0, hang: 'line' }

const item = cva({
  base: {
    '--d': '0px',
    position: 'absolute',
    left: { base: 'var(--w)', xl: 'calc(var(--c0) + var(--c) * var(--cw))' },
    right: { base: '16px', md: '32px', xl: 'auto' },
    top: 'calc(var(--t) + var(--n) * var(--u) + var(--d))',
    width: { xl: 'var(--cw)' },
    paddingTop: '2px',
    _before: {
      content: '""',
      position: 'absolute',
      left: { base: '0px', xl: 'calc(var(--c) * -1 * var(--cw))' },
      right: { base: '0px', xl: '24px' },
      top: '0px',
      height: '2px',
      bg: 'accent',
    },
  },
  variants: {
    hang: {
      line: {},
      newest: { _before: { right: { base: '0px', xl: '0px' } } },
      under: {
        '--d': { base: '58px', md: '0px' },
        left: {
          base: 'var(--w)',
          md: 'calc(var(--w) + 260px)',
          xl: 'calc(var(--c0) + var(--c) * var(--cw))',
        },
        _before: { display: { base: 'none', md: 'block' } },
      },
      ink: { _before: { display: 'none' } },
      inkUnder: {
        '--d': { base: '58px', md: '0px' },
        left: {
          base: 'var(--w)',
          md: 'calc(var(--w) + 260px)',
          xl: 'calc(var(--c0) + var(--c) * var(--cw))',
        },
        _before: { display: 'none' },
      },
    },
  },
})

const link = css({
  display: 'block',
  minHeight: '50px',
  paddingTop: { base: '6px', xl: '9px' },
  paddingLeft: { base: '18px', md: '28px', xl: '0px' },
})

const title = cva({
  base: {
    display: 'block',
    fontFamily: 'display',
    fontWeight: 'bold',
    fontSize: { base: '30px', md: '38px', xl: 'clamp(38px, 3vw, 48px)' },
    lineHeight: { base: '31px', md: '38px', xl: '46px' },
    letterSpacing: { base: '-0.02em', xl: '-0.03em' },
    whiteSpace: 'nowrap',
    _groupHover: {
      textDecoration: 'underline',
      textDecorationThickness: '3px',
      textUnderlineOffset: '5px',
    },
  },
  variants: {
    ink: { true: { color: 'fieldInk' }, false: { color: 'text' } },
  },
})

const meta = cva({
  base: {
    display: 'block',
    fontSize: '14px',
    lineHeight: { base: '17px', xl: '18px' },
    fontWeight: 'bold',
  },
  variants: {
    ink: { true: { color: 'fieldInkMuted' }, false: { color: 'textMuted' } },
  },
})

const PLACED = projects.map((project) => {
  const slot = SLOTS[project.slug] ?? DEFAULT_SLOT
  return {
    ...slot,
    slug: project.slug,
    title: project.title,
    type: project.type,
    year: project.year,
    ink: slot.hang === 'ink' || slot.hang === 'inkUnder',
  }
})

export function ProjectHangers() {
  return (
    <ul className={css({ listStyle: 'none' })}>
      {PLACED.map((p) => (
        <li
          key={p.slug}
          style={{ '--n': 2026 - p.year, '--c': p.col } as CSSProperties}
          className={item({ hang: p.hang })}
        >
          <a href={`/work/${p.slug}`} className={`group ${link}`}>
            <span className={title({ ink: p.ink })}>{p.title}</span>
            <small className={meta({ ink: p.ink })}>
              {p.type}, {p.year}
            </small>
          </a>
        </li>
      ))}
    </ul>
  )
}

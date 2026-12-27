import { css, cx } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]
type Tone = 'ink' | 'bone' | 'sky'
type Look = { tone: Tone; path: string; holeY: number; holeR: number }

const L1 = 'M96 5C142 -2 178 14 197 50C186 88 148 108 98 106C48 104 4 92 3 56C2 26 48 12 96 5Z'
const L2 = 'M108 4C158 4 198 22 197 58C196 94 148 107 100 106C56 105 22 92 3 64C18 26 58 4 108 4Z'
const L3 =
  'M90 7C130 0 172 2 190 26C206 54 186 88 150 101C112 113 52 106 22 88C-2 72 -2 44 20 28C38 15 62 12 90 7Z'
const L4 =
  'M104 4C140 6 176 34 194 66C204 92 176 106 140 104C104 101 66 110 28 104C-4 98 -2 70 14 50C36 22 66 2 104 4Z'

const FALLBACK: Look = { tone: 'ink', path: L1, holeY: 12, holeR: 2 }

const LOOKS: Record<string, Look> = {
  spaceman: { tone: 'ink', path: L1, holeY: 12, holeR: 1.8 },
  fishsticks: { tone: 'sky', path: L3, holeY: 13, holeR: 2 },
  '15th-club': { tone: 'bone', path: L2, holeY: 12, holeR: 2 },
  'dougmar-ch': { tone: 'bone', path: L1, holeY: 12, holeR: 2 },
  teeturn: { tone: 'ink', path: L4, holeY: 12, holeR: 2.4 },
  politweets: { tone: 'sky', path: L2, holeY: 12, holeR: 2.4 },
  twittertale: { tone: 'ink', path: L3, holeY: 13, holeR: 2.4 },
}

const METAL: Record<Tone, string> = {
  ink: css({ fill: 'borderStrong' }),
  bone: css({ fill: 'field' }),
  sky: css({ fill: 'accent' }),
}

const HOLE: Record<Tone, string> = {
  ink: css({ fill: 'text' }),
  bone: css({ fill: 'fieldInk' }),
  sky: css({ fill: 'accentText' }),
}

const INK: Record<Tone, string> = {
  ink: css({ color: 'text' }),
  bone: css({ color: 'fieldInk' }),
  sky: css({ color: 'accentText' }),
}

const words = css({
  position: 'absolute',
  top: '8%',
  right: '0',
  bottom: '0',
  left: '0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  whiteSpace: 'nowrap',
})

export function LeafFace({ project }: { project: Project }) {
  const look = LOOKS[project.slug] ?? FALLBACK
  return (
    <>
      <svg
        viewBox="0 0 200 110"
        aria-hidden="true"
        className={css({
          position: 'absolute',
          left: '0',
          top: '0',
          width: '100%',
          height: '100%',
          overflow: 'visible',
        })}
      >
        <path d={look.path} className={METAL[look.tone]} />
        <circle cx="100" cy={look.holeY} r={look.holeR} className={HOLE[look.tone]} />
      </svg>
      <div className={cx(words, INK[look.tone])}>
        <b className={css({ fontFamily: 'display', fontWeight: 'bold', lineHeight: '1' })}>
          {project.title}
        </b>
        <span className={css({ lineHeight: '1.25', marginTop: '0.22em' })}>
          {`${project.type}, ${project.year}`}
        </span>
      </div>
    </>
  )
}

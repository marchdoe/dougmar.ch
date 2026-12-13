import { projects } from '../../content/projects'

type Project = (typeof projects)[number]
export type AnswerRow = { project: Project; at: string }

const KEY = [
  { slug: 'spaceman', at: 'D6 →' },
  { slug: 'fishsticks', at: 'D2 ↓' },
  { slug: '15th-club', at: 'G2 ↓' },
  { slug: 'dougmar-ch', at: 'B3 ↓' },
  { slug: 'teeturn', at: 'E12 →' },
  { slug: 'politweets', at: 'L2 ↓' },
  { slug: 'twittertale', at: 'A1 →' },
]

const keyed: AnswerRow[] = KEY.flatMap((k) => {
  const project = projects.find((p) => p.slug === k.slug)
  return project ? [{ project, at: k.at }] : []
})

const rest: AnswerRow[] = projects
  .filter((p) => !KEY.some((k) => k.slug === p.slug))
  .map((project) => ({ project, at: '' }))

export const answerRows: AnswerRow[] = [...keyed, ...rest]
export const foundCount = keyed.length

const years = projects.map((p) => p.year)
export const yearRange = `${Math.min(...years)}\u2013${Math.max(...years)}`

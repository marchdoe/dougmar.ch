import { experiments, featuredProject, selectedWork } from '../../content/projects'

export type ProjectRecord = (typeof selectedWork)[number]
export type Chapter = { project: ProjectRecord; n: string }

export function chapterList(): Chapter[] {
  const list = [featuredProject, ...selectedWork, ...experiments].filter(
    (p): p is ProjectRecord => p !== undefined
  )
  return list.map((project, i) => ({ project, n: String(i + 1).padStart(2, '0') }))
}

export function chapterNumber(slug: string): string | undefined {
  return chapterList().find((c) => c.project.slug === slug)?.n
}

export function yearSpan(chapters: Chapter[]): { min: number; max: number } {
  const years = [...chapters.map((c) => c.project.year), 2026]
  const min = Math.min(...years)
  const max = Math.max(...years)
  return { min, max: max > min ? max : min + 1 }
}

export function pct(value: number, min: number, max: number): string {
  return `${((value - min) / (max - min)) * 100}%`
}

const MARKS: Record<string, { stem: string; right: boolean }> = {
  politweets: { stem: '66px', right: false },
  twittertale: { stem: '36px', right: false },
  spaceman: { stem: '66px', right: false },
  teeturn: { stem: '36px', right: false },
  fishsticks: { stem: '6px', right: true },
  '15th-club': { stem: '36px', right: true },
  'dougmar-ch': { stem: '66px', right: true },
}

export function markFor(slug: string): { stem: string; right: boolean } {
  return MARKS[slug] ?? { stem: '6px', right: false }
}

export function textField(p: object, key: string): string {
  const v: unknown = Reflect.get(p, key)
  return typeof v === 'string' ? v : ''
}

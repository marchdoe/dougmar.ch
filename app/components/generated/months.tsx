import type { projects } from '../../content/projects'
import type { Ground } from './grounds'

export type CaseProject = (typeof projects)[number]

// `first` is the weekday the month opens on in 2027, Sunday as 0.
export type Month = { name: string; first: number; days: number }

export type ProjectMonth = Month & {
  slug: string
  ground: Ground
  edge: 'none' | 'tablet' | 'desktop' | 'both'
}

export const january: Month = { name: 'January', first: 5, days: 31 }
export const february: Month = { name: 'February', first: 1, days: 28 }
export const march: Month = { name: 'March', first: 1, days: 31 }
export const april: Month = { name: 'April', first: 4, days: 30 }
export const may: Month = { name: 'May', first: 6, days: 31 }

const june: ProjectMonth = {
  slug: 'spaceman',
  name: 'June',
  first: 2,
  days: 30,
  ground: 'field',
  edge: 'none',
}

export const projectMonths: ProjectMonth[] = [
  june,
  { slug: 'fishsticks', name: 'July', first: 4, days: 31, ground: 'bg', edge: 'none' },
  { slug: '15th-club', name: 'August', first: 0, days: 31, ground: 'bg', edge: 'both' },
  { slug: 'dougmar-ch', name: 'September', first: 3, days: 30, ground: 'bg', edge: 'desktop' },
  { slug: 'teeturn', name: 'October', first: 5, days: 31, ground: 'surface', edge: 'tablet' },
  { slug: 'politweets', name: 'November', first: 1, days: 30, ground: 'surface', edge: 'desktop' },
  { slug: 'twittertale', name: 'December', first: 3, days: 31, ground: 'surface', edge: 'both' },
]

export function monthFor(slug: string): ProjectMonth {
  return projectMonths.find((month) => month.slug === slug) ?? june
}

// The circled day is the project's year: the 18th is 2018.
export function dayForYear(year: number): number {
  return year % 100
}

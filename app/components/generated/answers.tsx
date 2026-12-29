import { projects } from '../../content/projects'
import type { Flow, Place } from './Word'

type Slot = { slug: string; clue: string; flow: Flow; at: Place }

// Where each project sits in the grid, and the clue number it answers.
const slots: Slot[] = [
  { slug: 'spaceman', clue: '3 Down', flow: 'downWide', at: { mx: 0, my: 27, x: 7, y: 0 } },
  { slug: 'fishsticks', clue: '10 Across', flow: 'downPhone', at: { mx: 0, my: 18, x: 6, y: 11 } },
  { slug: '15th-club', clue: '8 Down', flow: 'down', at: { mx: 3, my: 13, x: 13, y: 7 } },
  { slug: 'dougmar-ch', clue: '5 Down', flow: 'down', at: { mx: 0, my: 0, x: 2, y: 5 } },
  { slug: 'teeturn', clue: '11 Down', flow: 'downWide', at: { mx: 0, my: 15, x: 11, y: 11 } },
  { slug: 'politweets', clue: '9 Across', flow: 'downPhone', at: { mx: 4, my: 21, x: 5, y: 9 } },
  { slug: 'twittertale', clue: '12 Across', flow: 'downPhone', at: { mx: 6, my: 19, x: 5, y: 16 } },
]

export const answers = slots.flatMap((slot) =>
  projects
    .filter((project) => project.slug === slot.slug)
    .map((project) => ({
      ...slot,
      title: project.title,
      squares: project.title.replace(/\s/g, ''),
      meta: `${project.type}, ${project.year}`,
      href: `/work/${project.slug}`,
    }))
)

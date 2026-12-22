import { projects } from '../../content/projects'

type Proj = (typeof projects)[number]

export type Position = { name: string; players: Proj[] }

export function positions(): Position[] {
  const out: Position[] = []
  for (const p of projects) {
    const hit = out.find((g) => g.name === p.type)
    if (hit) hit.players.push(p)
    else out.push({ name: p.type, players: [p] })
  }
  return out
}

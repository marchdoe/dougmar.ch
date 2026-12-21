import { BallTitle } from './BallTitle'
import type { Project } from './caseFields'
import { CaseMeta } from './CaseMeta'
import { GameBall } from './GameBall'
import { HeroStage } from './HeroStage'
import { Plaque } from './Plaque'

export function CaseHero({ project }: { project: Project }) {
  return (
    <HeroStage>
      <GameBall short>
        <BallTitle
          eyebrow={`${project.type} · ${project.year}`}
          title={project.title}
          deck={project.role}
        />
      </GameBall>
      <Plaque label="Box score" title={project.title}>
        <CaseMeta project={project} />
      </Plaque>
    </HeroStage>
  )
}

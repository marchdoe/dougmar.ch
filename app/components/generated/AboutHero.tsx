import { identity } from '../../content/about'
import { BallTitle } from './BallTitle'
import { GameBall } from './GameBall'
import { HeroStage } from './HeroStage'
import { Plaque } from './Plaque'
import { PlaqueStatement } from './PlaqueStatement'

export function AboutHero() {
  return (
    <HeroStage>
      <GameBall short>
        <BallTitle eyebrow={identity.name} title="About" deck={identity.role} />
      </GameBall>
      <Plaque label="Presented to" title={identity.name}>
        <PlaqueStatement />
      </Plaque>
    </HeroStage>
  )
}

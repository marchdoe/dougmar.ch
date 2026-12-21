import { BallTitle } from './BallTitle'
import { GameBall } from './GameBall'
import { HeroStage } from './HeroStage'

export function MissingCase() {
  return (
    <HeroStage>
      <GameBall short>
        <BallTitle eyebrow="Case file" title="Not found" />
      </GameBall>
    </HeroStage>
  )
}

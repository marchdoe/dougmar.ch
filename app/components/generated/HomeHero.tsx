import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { GameBall } from './GameBall'
import { HeroStage } from './HeroStage'
import { Plaque } from './Plaque'
import { PlaqueStatement } from './PlaqueStatement'

const others = css({
  display: { base: 'none', xl: 'flex' },
  flexDirection: 'column',
  gap: '8px',
  position: 'absolute',
  left: '7.4%',
  top: '50%',
  transform: 'translateY(-50%)',
  textAlign: 'left',
  alignItems: 'flex-start',
})
const othersLabel = css({
  fontSize: '13px',
  fontWeight: '600',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
})
const othersLine = css({
  fontFamily: 'display',
  fontSize: '22px',
  lineHeight: '1.1',
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: 'fieldInk',
  whiteSpace: 'nowrap',
})
const result = css({ fontStyle: 'normal', color: 'fieldInkMuted', marginLeft: '7px' })

const score = css({
  fontFamily: 'display',
  fontSize: { base: '34px', xl: 'clamp(48px, 4vw, 64px)' },
  lineHeight: '1',
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: 'fieldInk',
  whiteSpace: 'nowrap',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})
const scoreLabel = css({
  display: 'block',
  fontFamily: 'body',
  fontSize: { base: '12px', xl: '13px' },
  fontWeight: '600',
  letterSpacing: '0.14em',
  color: 'fieldInkMuted',
  marginBottom: { base: '8px', xl: '10px' },
})

const title = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '81px', xl: 'clamp(81px, calc(54.7px + 7.31vw), 160px)' },
  lineHeight: '0.9',
  letterSpacing: '-0.005em',
  textTransform: 'uppercase',
  textAlign: 'center',
  marginTop: '14px',
  marginBottom: { base: '14px', xl: '16px' },
  color: 'fieldInk',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})
const word = css({ display: { base: 'block', xl: 'inline' } })

const role = css({
  fontSize: { base: '14px', xl: '16px' },
  fontWeight: '600',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  lineHeight: '1.35',
  color: 'fieldInkMuted',
  maxWidth: { base: '15em', xl: 'none' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})
const date = css({
  fontSize: { base: '12px', xl: '13px' },
  fontWeight: '600',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  marginTop: '8px',
})

export function HomeHero() {
  const words = identity.name.split(' ')
  return (
    <HeroStage hideScoresWide>
      <GameBall>
        <div className={others}>
          <small className={othersLabel}>Also Sunday</small>
          <span className={othersLine}>
            Red Wings 4–1<em className={result}>W</em>
          </span>
          <span className={othersLine}>
            Pistons 115–118<em className={result}>L</em>
          </span>
        </div>
        <div className={score}>
          <small className={scoreLabel}>Final</small>Lions 27–24
        </div>
        <h1 className={title}>
          {words.map((w, i) => (
            <span key={w} className={word}>
              {i > 0 ? ` ${w}` : w}
            </span>
          ))}
        </h1>
        <p className={role}>{identity.role}</p>
        <div className={date}>Dec. 20, 2026</div>
      </GameBall>
      <Plaque label="Presented to" title={identity.name}>
        <PlaqueStatement />
      </Plaque>
    </HeroStage>
  )
}

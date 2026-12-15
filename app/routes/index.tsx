import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { CentreCircle } from '../components/generated/CentreCircle'
import { CourtFloor } from '../components/generated/CourtFloor'
import { FreeThrowCircle } from '../components/generated/FreeThrowCircle'
import { FromDeep } from '../components/generated/FromDeep'
import { HomeKey } from '../components/generated/HomeKey'
import { InsideTheArc } from '../components/generated/InsideTheArc'
import { Score } from '../components/generated/Score'
import { ThreePointLine } from '../components/generated/ThreePointLine'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

const court = css({
  position: 'relative',
  height: { xl: 'calc(47 * var(--ft))' },
  bg: 'bg',
  borderBottom: 'var(--line) solid',
  borderBottomColor: 'border',
})

// Below xl this block is the painted floor. At xl the drawn floor takes over.
const inside = css({
  position: { base: 'relative', xl: 'static' },
  bg: { base: 'surface', xl: 'bg' },
})

function HomePage() {
  return (
    <>
      <div data-court="home" className={court}>
        <CourtFloor />
        <div className={inside}>
          <HomeKey />
          <FreeThrowCircle />
          <Score />
          <InsideTheArc />
        </div>
        <div className={css({ display: { base: 'block', xl: 'none' } })}>
          <ThreePointLine />
        </div>
        <FromDeep />
        <CentreCircle />
      </div>
      <SiteCallout />
    </>
  )
}

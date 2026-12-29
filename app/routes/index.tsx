import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { ClueList } from '../components/generated/ClueList'
import { HomeStatement } from '../components/generated/HomeStatement'
import { Puzzle } from '../components/generated/Puzzle'

export const Route = createFileRoute('/')({ component: HomePage })

// --c is one square: 8 to a row on phones, 16 from 640 up.
const sheet = css({
  '--c': {
    base: 'calc((100vw - 8px) / 8)',
    sm: 'calc((min(100vw, 1536px) - 64px) / 16)',
    lg: 'calc((min(100vw, 1536px) - 96px) / 16)',
  },
  // Contains the puzzle's top margin so it never collapses out of the sheet.
  display: 'flow-root',
  '@media (min-width: 1360px)': {
    position: 'relative',
    width: 'calc(var(--c) * 16)',
    marginInline: 'auto',
    marginBottom: '64px',
    // The statement and clue list are placed from the puzzle's own top edge.
    display: 'block',
  },
})

function HomePage() {
  return (
    <>
      <div className={sheet}>
        <Puzzle />
        <HomeStatement />
        <ClueList />
      </div>
      <SiteCallout />
    </>
  )
}

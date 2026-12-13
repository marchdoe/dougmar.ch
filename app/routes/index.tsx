import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { HomeHero } from '../components/generated/HomeHero'
import { WorkList } from '../components/generated/WorkList'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HomeHero />
      <WorkList />
      <div
        className={css({
          marginTop: { base: '56px', md: '64px', xl: '88px' },
          marginInline: { base: '-16px', md: '-40px', xl: '-64px' },
          borderTop: '2px solid',
          borderTopColor: 'borderStrong',
          borderBottom: '2px solid',
          borderBottomColor: 'borderStrong',
        })}
      >
        <SiteCallout />
      </div>
    </>
  )
}

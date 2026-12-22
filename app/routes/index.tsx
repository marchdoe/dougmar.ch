import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { DepthChart } from '../components/generated/DepthChart'
import { HomeSpine } from '../components/generated/HomeSpine'
import { NotesSection } from '../components/generated/NotesSection'

export const Route = createFileRoute('/')({ component: HomePage })

const sheet = css({
  position: 'relative',
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
  xl: {
    display: 'grid',
    gridTemplateColumns: '120px minmax(0, 1fr)',
    columnGap: '40px',
    paddingTop: '16px',
  },
})

function HomePage() {
  return (
    <>
      <div className={sheet}>
        <HomeSpine />
        <DepthChart />
      </div>
      <NotesSection />
      <SiteCallout />
    </>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { HomeBody } from '../components/generated/HomeBody'
import { HomeTop } from '../components/generated/HomeTop'
import { ProofEnd } from '../components/generated/ProofEnd'
import { WorkIndex } from '../components/generated/WorkIndex'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HomeTop />
      <HomeBody />
      <WorkIndex />
      <ProofEnd />
      <div className={css({ marginInline: { base: '-20px', md: '-40px', xl: '-48px' } })}>
        <SiteCallout />
      </div>
    </>
  )
}

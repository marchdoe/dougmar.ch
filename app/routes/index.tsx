import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { SignalLedger } from '../components/generated/SignalLedger'
import { SimpleBand } from '../components/generated/SimpleBand'
import { WorkIndex } from '../components/generated/WorkIndex'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <section
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '1fr 1fr' },
        })}
      >
        <SimpleBand />
        <SignalLedger />
      </section>
      <WorkIndex />
      <SiteCallout />
    </>
  )
}

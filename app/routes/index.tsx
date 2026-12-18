import { createFileRoute } from '@tanstack/react-router'
import { cx } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { HomeStrip } from '../components/generated/HomeStrip'
import { HomeTicket } from '../components/generated/HomeTicket'
import { shell, shellFoot, shellTop } from '../components/generated/styles'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <div className={cx(shell, shellTop, shellFoot)}>
        <HomeTicket />
        <HomeStrip />
      </div>
      <SiteCallout />
    </>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { cx } from '../../styled-system/css'
import { AboutTicket } from '../components/generated/AboutTicket'
import { shell, shellFoot, shellTop } from '../components/generated/styles'
import { TimelineStrip } from '../components/generated/TimelineStrip'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <div className={cx(shell, shellTop, shellFoot)}>
      <AboutTicket />
      <TimelineStrip />
    </div>
  )
}

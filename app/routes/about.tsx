import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { AboutCapabilities, AboutEducation } from '../components/generated/AboutCredentials'
import { AboutDiscs } from '../components/generated/AboutDiscs'
import { AboutTimeline } from '../components/generated/AboutTimeline'
import { PageHead } from '../components/generated/PageHead'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

const rail = css({
  maxWidth: '1440px',
  marginInline: 'auto',
  paddingInline: { base: '20px', sm: '48px' },
  paddingBottom: { base: '64px', lg: '96px' },
})

const columns = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    lg: 'minmax(0, 1fr) 280px',
    xl: 'minmax(0, 1fr) 360px',
  },
  columnGap: { lg: '64px', xl: '96px' },
})

// The same body sizes the statement carries on the home page.
const standfirst = css({
  fontSize: { base: '17px', sm: '20px', xl: '22px' },
  lineHeight: '1.5',
  maxWidth: '50ch',
  margin: '0',
  paddingTop: { base: '24px', lg: '56px' },
})

function AboutPage() {
  return (
    <>
      <PageHead title="About" />
      <div className={rail}>
        <div className={columns}>
          <div className={css({ minWidth: '0' })}>
            <p className={standfirst}>{identity.statement}</p>
            <AboutTimeline />
          </div>
          <div className={css({ minWidth: '0' })}>
            <AboutDiscs />
            <AboutEducation />
          </div>
        </div>
        <AboutCapabilities />
      </div>
    </>
  )
}

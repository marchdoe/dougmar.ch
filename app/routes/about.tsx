import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { AboutName } from '../components/generated/AboutName'
import { AboutPersonal } from '../components/generated/AboutPersonal'
import { AboutSkills } from '../components/generated/AboutSkills'
import { AboutTimeline } from '../components/generated/AboutTimeline'
import { BarPage } from '../components/generated/BarPage'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

const masthead = css({
  gridColumn: '2',
  gridRow: '1',
  minWidth: '0px',
  paddingTop: { base: '20px', md: '32px', xl: '40px' },
})

// Full page width on the phone, beside the bar from 768px up.
const column = css({
  gridColumn: { base: '1 / -1', md: '2' },
  gridRow: '2',
  minWidth: '0px',
  paddingBottom: { base: '56px', md: '80px' },
})

const statement = css({
  marginLeft: { base: '18px', md: '28px', xl: '72px' },
  marginRight: { base: '16px', md: '32px', xl: '48px' },
  marginBottom: '0px',
  maxWidth: '600px',
  fontSize: { base: '18px', md: '22px' },
  lineHeight: { base: '28px', md: '34px' },
})

function AboutPage() {
  return (
    <>
      <BarPage figure="About" heading={<AboutName />} slim>
        <div className={masthead}>
          <p className={statement}>{identity.statement}</p>
        </div>
        <div className={column}>
          <AboutTimeline />
          <AboutSkills />
        </div>
      </BarPage>
      <AboutPersonal />
    </>
  )
}

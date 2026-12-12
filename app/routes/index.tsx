import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { HomeMasthead } from '../components/generated/HomeMasthead'
import { HomeNotes } from '../components/generated/HomeNotes'
import { HomeSignals } from '../components/generated/HomeSignals'
import { HomeSpecs } from '../components/generated/HomeSpecs'
import { PartsList } from '../components/generated/PartsList'
import { SheetFrame } from '../components/generated/SheetFrame'

export const Route = createFileRoute('/')({ component: HomePage })

const calloutSlot = css({ gridColumn: '1 / -1', minWidth: '0px' })

function HomePage() {
  return (
    <SheetFrame>
      <HomeMasthead />
      <HomeSpecs />
      <HomeNotes />
      <HomeSignals />
      <PartsList />
      <div className={calloutSlot}>
        <SiteCallout />
      </div>
    </SheetFrame>
  )
}

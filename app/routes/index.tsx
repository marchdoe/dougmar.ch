import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { Lid } from '../components/generated/Lid'
import { Pile } from '../components/generated/Pile'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

const parcel = css({ position: 'relative', isolation: 'isolate' })

const longRibbon = css({
  position: 'absolute',
  zIndex: '-1',
  top: '0px',
  bottom: '0px',
  left: { base: '50%', xl: '45.7%' },
  width: { base: '76px', md: '120px', xl: '176px' },
  marginLeft: { base: '-38px', md: '-60px', xl: '-88px' },
  bg: 'accent',
  borderInlineWidth: 'var(--sel)',
  borderInlineStyle: 'solid',
  borderInlineColor: 'borderStrong',
})

function HomePage() {
  return (
    <div className={parcel}>
      <div className={longRibbon} aria-hidden="true" />
      <Lid />
      <main>
        <Pile />
      </main>
      <SiteCallout />
    </div>
  )
}

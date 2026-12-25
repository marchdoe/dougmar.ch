import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { Bow } from '../components/generated/Bow'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0',
  zIndex: '9999',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bg: 'bg',
  color: 'text',
})

const card = css({
  position: 'relative',
  isolation: 'isolate',
  flexShrink: '0',
  width: '1200px',
  height: '630px',
  bg: 'bg',
})

const upright = css({
  position: 'absolute',
  top: '0px',
  bottom: '0px',
  left: '571px',
  width: '132px',
  marginLeft: '-66px',
  bg: 'accent',
  borderInlineWidth: '6px',
  borderInlineStyle: 'solid',
  borderInlineColor: 'borderStrong',
})

const phrase = css({
  position: 'absolute',
  left: '0px',
  right: '0px',
  top: '232px',
  height: '176px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '56px',
  bg: 'accent',
  color: 'accentText',
  borderBlockWidth: '6px',
  borderBlockStyle: 'solid',
  borderBlockColor: 'borderStrong',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '128px',
  lineHeight: '1',
  letterSpacing: '-0.045em',
})

const bow = css({
  position: 'absolute',
  left: '571px',
  top: '320px',
  width: '380px',
  transform: 'translate(-50%, -47.14%)',
})

const mark = css({ position: 'absolute', left: '56px', top: '56px' })

const role = css({
  position: 'absolute',
  left: '56px',
  bottom: '56px',
  width: '340px',
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: '26px',
  lineHeight: '1.3',
  letterSpacing: '-0.015em',
})

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <div className={upright} aria-hidden="true" />
        <h1 className={phrase}>
          <span>Doug</span> <span>March</span>
        </h1>
        <div className={bow} aria-hidden="true">
          <Bow variant="tied" />
        </div>
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <p className={role}>{identity.role}</p>
      </div>
    </div>
  )
}

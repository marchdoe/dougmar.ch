import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const screen = css({
  position: 'fixed',
  inset: '0',
  zIndex: '9999',
  bg: 'bg',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const card = css({
  position: 'relative',
  boxSizing: 'border-box',
  width: '1200px',
  height: '630px',
  flexShrink: '0',
  bg: 'field',
  color: 'fieldInk',
  paddingBlock: '80px',
  paddingInline: '80px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  rowGap: '28px',
  textAlign: 'center',
})

const top = css({ display: 'flex', alignItems: 'center', gap: '20px' })
const label = css({
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.2',
  fontWeight: '600',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
})
const middle = css({ display: 'flex', flexDirection: 'column', alignItems: 'center' })
const final = css({
  fontFamily: 'display',
  fontSize: '32px',
  lineHeight: '1',
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: 'fieldInk',
})
const title = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: '128px',
  lineHeight: '0.9',
  letterSpacing: '-0.005em',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  color: 'fieldInk',
  marginTop: '12px',
})
const role = css({
  fontFamily: 'body',
  fontSize: '18px',
  lineHeight: '1.2',
  fontWeight: '600',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
})

function OgCard() {
  return (
    <div className={screen}>
      <div className={card}>
        <div className={top}>
          <BrandLockup variant="mark-only-md" mode="original" />
          <span className={label}>Game ball, Dec. 21, 2026</span>
        </div>
        <div className={middle}>
          <div className={final}>Lions 27–24</div>
          <h1 className={title}>{identity.name}</h1>
        </div>
        <p className={role}>{identity.role}</p>
      </div>
    </div>
  )
}

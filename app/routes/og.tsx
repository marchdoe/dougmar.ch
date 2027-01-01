import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0',
  zIndex: '9999',
  bg: 'bg',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const card = css({
  width: '1200px',
  height: '630px',
  flexShrink: '0',
  display: 'grid',
  gridTemplateColumns: '320px 880px',
  bg: 'bg',
  color: 'text',
})

const redSheet = css({ position: 'relative', bg: 'accent', color: 'accentText' })

const mark = css({ position: 'absolute', top: '48px', left: '48px', lineHeight: '1' })

const one = css({
  position: 'absolute',
  left: '44px',
  bottom: '52px',
  fontFamily: 'display',
  fontSize: '320px',
  lineHeight: '1.2',
})

const holiday = css({
  position: 'absolute',
  left: '48px',
  bottom: '48px',
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: '40px',
  lineHeight: '1.2',
  whiteSpace: 'nowrap',
})

const nameSheet = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  paddingBlock: '48px',
  paddingInline: '56px',
})

const head = css({
  display: 'flex',
  justifyContent: 'space-between',
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: '48px',
  lineHeight: '1.2',
})

const name = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  fontSize: '184px',
  lineHeight: '1',
  marginLeft: '-6px',
  whiteSpace: 'nowrap',
})

const role = css({ fontSize: '34px', fontWeight: '600', lineHeight: '1.3' })

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <div className={redSheet}>
          <div className={mark}>
            <BrandLockup variant="mark-only-md" mode="original" />
          </div>
          <span className={one}>1</span>
          <span className={holiday}>New Year's Day</span>
        </div>
        <div className={nameSheet}>
          <div className={head}>
            <span>January</span>
            <span>2027</span>
          </div>
          <div>
            <h1 className={name}>{identity.name}</h1>
            <div className={role}>{identity.role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

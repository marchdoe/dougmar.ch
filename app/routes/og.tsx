import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { RingMarks, ringClass } from '../components/generated/Ring'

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
  position: 'relative',
  flexShrink: '0',
  width: '1200px',
  height: '630px',
  bg: 'bg',
  color: 'text',
})

const goalLine = css({
  position: 'absolute',
  left: '0',
  right: '0',
  top: '28px',
  height: '8px',
  bg: 'accent',
})

const crease = css({
  boxSizing: 'border-box',
  position: 'absolute',
  left: '482px',
  top: '36px',
  width: '236px',
  height: '120px',
  paddingTop: '22px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  bg: 'surface',
  borderStyle: 'solid',
  borderColor: 'accent',
  borderTopWidth: '0px',
  borderLeftWidth: '8px',
  borderRightWidth: '8px',
  borderBottomWidth: '8px',
  borderBottomLeftRadius: '118px',
  borderBottomRightRadius: '118px',
})

const phrase = css({
  '--ring': '420px',
  '--ey': '86px',
  position: 'absolute',
  left: '60px',
  right: '60px',
  top: '124px',
  marginTop: '0px',
  marginBottom: '0px',
  display: 'flex',
  justifyContent: 'space-between',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: '132px',
  lineHeight: '1',
})

const blueLine = css({
  position: 'absolute',
  left: '0',
  right: '0',
  bottom: '0',
  height: '40px',
  bg: 'borderStrong',
})

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <div aria-hidden="true" className={goalLine} />
        <div className={crease}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <h1 className={phrase}>
          <span className={ringClass}>
            <RingMarks>Doug</RingMarks>
          </span>{' '}
          <span className={ringClass}>
            <RingMarks>March</RingMarks>
          </span>
        </h1>
        <div aria-hidden="true" className={blueLine} />
      </div>
    </div>
  )
}

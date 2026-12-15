import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'

export const Route = createFileRoute('/og')({ component: OgCard })

// The card is pinned to the top of the cover, so its margins hold even when the
// window is taller than 630px.
const cover = css({
  position: 'fixed',
  inset: '0',
  zIndex: '9999',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  bg: 'surface',
})

const card = css({
  position: 'relative',
  flexShrink: '0',
  width: '1200px',
  height: '630px',
  bg: 'surface',
})

const key = css({
  position: 'absolute',
  top: '0',
  bottom: '0',
  left: '150px',
  width: '900px',
  bg: 'field',
  color: 'fieldInk',
  textAlign: 'center',
  borderLeft: '6px solid',
  borderLeftColor: 'border',
  borderRight: '6px solid',
  borderRightColor: 'border',
})

const board = css({
  position: 'absolute',
  top: '40px',
  left: '50%',
  width: '220px',
  height: '6px',
  marginLeft: '-110px',
  bg: 'fieldInk',
})

const rim = css({
  position: 'absolute',
  top: '54px',
  left: '50%',
  width: '64px',
  height: '64px',
  marginLeft: '-32px',
  border: '6px solid',
  borderColor: 'fieldInk',
  borderRadius: '50%',
})

const phrase = css({
  position: 'absolute',
  top: '150px',
  left: '0',
  right: '0',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '180px',
  lineHeight: '0.84',
  letterSpacing: '-0.015em',
  textTransform: 'uppercase',
})

const word = css({ display: 'block' })

// The shift centres the mark's disc under the name, as it sits on the court.
const ball = css({
  position: 'absolute',
  top: '490px',
  left: '50%',
  width: 'max-content',
  transform: 'translateX(-42.1%)',
})

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <div className={key}>
          <i aria-hidden="true" className={board} />
          <i aria-hidden="true" className={rim} />
          <h1 className={phrase}>
            <span className={word}>Doug </span>
            <span className={word}>March</span>
          </h1>
          <div className={ball}>
            <BrandLockup variant="mark-only-md" mode="original" />
          </div>
        </div>
      </div>
    </div>
  )
}

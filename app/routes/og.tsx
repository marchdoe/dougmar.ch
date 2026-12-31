import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0px',
  zIndex: 9999,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bg: 'bg',
})

const card = css({
  position: 'relative',
  flexShrink: '0',
  width: '1200px',
  height: '630px',
  bg: 'bg',
})

const winningBar = css({
  position: 'absolute',
  left: '0px',
  top: '72px',
  bottom: '0px',
  width: '740px',
  bg: 'accent',
  color: 'accentText',
})

const losingBar = css({
  position: 'absolute',
  left: '740px',
  right: '0px',
  top: '400px',
  bottom: '0px',
  bg: 'field',
})

// Zero margin: the browser's own h1 margin lifts the name into the mark.
const phrase = css({
  position: 'absolute',
  margin: '0px',
  left: '56px',
  bottom: '48px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '184px',
  lineHeight: '1',
  letterSpacing: '-0.035em',
  whiteSpace: 'nowrap',
  color: 'accentText',
})

const line = css({ display: 'block' })

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <div className={winningBar}>
          <div className={css({ position: 'absolute', left: '64px', top: '44px' })}>
            <BrandLockup variant="mark-only-md" mode="original" />
          </div>
          <h1 className={phrase}>
            <span className={line}>Doug</span> <span className={line}>March</span>
          </h1>
        </div>
        <div className={losingBar} />
      </div>
    </div>
  )
}

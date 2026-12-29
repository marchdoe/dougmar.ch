import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { tiles, wordType } from '../components/generated/Tiles'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0',
  zIndex: 9999,
  display: 'grid',
  placeItems: 'center',
  bg: 'bg',
})

// Six 176px squares across, 72px in from either side.
const card = css({
  '--c': '176px',
  position: 'relative',
  flex: 'none',
  width: '1200px',
  height: '630px',
  bg: 'bg',
  color: 'text',
})

const name = css({ position: 'absolute', left: '72px', top: '72px', margin: '0' })

const mark = css({
  position: 'absolute',
  left: '952px',
  top: '72px',
  width: '176px',
  height: '176px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bg: 'surface',
})

const role = css({
  position: 'absolute',
  left: '72px',
  top: '478px',
  margin: '0',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '48px',
  lineHeight: '1.1',
  whiteSpace: 'nowrap',
})

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <h1 className={name}>
          <span className={wordType}>{tiles('Doug', 'name')}</span>{' '}
          <span className={wordType}>{tiles('March', 'name')}</span>
        </h1>
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <p className={role}>{identity.role}</p>
      </div>
    </div>
  )
}

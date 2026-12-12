import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0px',
  zIndex: 9999,
  bg: 'bg',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const card = css({
  position: 'relative',
  width: '1200px',
  height: '630px',
  flexShrink: 0,
  bg: 'field',
  color: 'fieldInk',
})

const frame = css({
  position: 'absolute',
  inset: '24px',
  border: '2px solid',
  borderColor: 'fieldBorder',
  pointerEvents: 'none',
})

const inner = css({
  position: 'absolute',
  top: '72px',
  bottom: '72px',
  left: '80px',
  right: '80px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

const top = css({
  position: 'relative',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
})

const tag = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'lede',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  marginBottom: '6px',
})

const heading = css({
  position: 'relative',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontSize: '160px',
  lineHeight: '0.88',
  letterSpacing: 'tight',
  color: 'fieldInk',
  textAlign: 'left',
})

const word = css({ display: 'block' })

function OgCard() {
  const words = identity.name.split(' ')
  return (
    <div className={cover}>
      <div className={card}>
        <div aria-hidden="true" className={frame} />
        <div className={inner}>
          <div className={top}>
            <div>
              <span className={tag}>Title</span>
              <span className={tag}>Sheet 1 of 3</span>
            </div>
            <BrandLockup variant="mark-only-md" mode="original" />
          </div>
          <h1 className={heading}>
            {words.map((w) => (
              <span key={w} className={word}>
                {w}
              </span>
            ))}
          </h1>
        </div>
      </div>
    </div>
  )
}

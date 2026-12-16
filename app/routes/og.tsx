import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const overlay = css({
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
  width: '1200px',
  height: '630px',
  flex: 'none',
  bg: 'bg',
  display: 'flex',
  alignItems: 'flex-start',
  paddingLeft: '96px',
  paddingRight: '80px',
  paddingTop: '18px',
  columnGap: '44px',
})

// #594F4D bottom rule maps to borderStrong, the nearest semantic token.
const beam = css({
  position: 'absolute',
  top: '0',
  left: '0',
  right: '0',
  height: '18px',
  bg: 'border',
  borderBottom: '2px solid',
  borderBottomColor: 'borderStrong',
})

const hang = css({
  position: 'relative',
  width: '560px',
  flex: 'none',
  paddingTop: '34px',
  _before: {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '14%',
    width: '2px',
    height: '34px',
    bg: 'borderStrong',
  },
  _after: {
    content: '""',
    position: 'absolute',
    top: '0',
    right: '14%',
    width: '2px',
    height: '34px',
    bg: 'borderStrong',
  },
})

const pole = css({ height: '6px', bg: 'textFaint', marginInline: '-6px', borderRadius: 'sm' })

const banner = css({
  height: '520px',
  bg: 'field',
  color: 'fieldInk',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  paddingTop: '40px',
  paddingInline: '40px',
  paddingBottom: '92px',
  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 52px), 0 100%)',
})

const eyebrow = css({
  fontSize: '16px',
  fontWeight: 'bold',
  letterSpacing: 'widest',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '140px',
  lineHeight: '0.92',
  letterSpacing: '-0.015em',
  color: 'fieldInk',
  marginTop: '14px',
})

const line = css({ display: 'block' })

const mark = css({ marginTop: '24px', flex: 'none' })

const pennants = css({ flex: '1', display: 'flex', gap: '14px' })

const pennant = css({
  position: 'relative',
  flex: '1',
  paddingTop: '34px',
  _before: {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '22%',
    width: '2px',
    height: '34px',
    bg: 'borderStrong',
  },
  _after: {
    content: '""',
    position: 'absolute',
    top: '0',
    right: '22%',
    width: '2px',
    height: '34px',
    bg: 'borderStrong',
  },
})

const clothRed = css({
  height: '380px',
  bg: 'field',
  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 22px), 0 100%)',
})
const clothWhite = css({
  height: '380px',
  bg: 'text',
  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 22px), 0 100%)',
})

function OgCard() {
  return (
    <div className={overlay}>
      <div className={card}>
        <div aria-hidden="true" className={beam} />
        <div className={hang}>
          <div className={pole} />
          <div className={banner}>
            <div className={eyebrow}>{identity.role}</div>
            <h1 className={heading}>
              {identity.name.split(' ').map((word) => (
                <span key={word} className={line}>
                  {word}
                </span>
              ))}
            </h1>
            <BrandLockup variant="mark-only-md" mode="original" className={mark} />
          </div>
        </div>
        <div aria-hidden="true" className={pennants}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={pennant}>
              <div className={pole} />
              <div className={i < 4 ? clothRed : clothWhite} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { BallNav } from './BallNav'
import { BallShapes } from './BallShapes'

const wrap = css({ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' })

const ballTall = css({
  position: 'relative',
  width: '100%',
  maxWidth: { base: '340px', xl: '1344px' },
  aspectRatio: { base: '340/600', xl: '1344/600' },
})

const ballShort = css({
  position: 'relative',
  width: '100%',
  maxWidth: { base: '340px', xl: '1344px' },
  aspectRatio: { base: '340/600', xl: '1344/440' },
})

const paint = css({
  position: 'absolute',
  inset: '0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  color: 'fieldInk',
  paddingInlineStart: { base: '20px', xl: '0' },
  paddingInlineEnd: { base: '46px', xl: '0' },
  paddingTop: { base: '0', xl: '44px' },
})

const markLink = css({ display: 'block', marginBottom: { base: '24px', xl: '18px' } })

const cradle = css({
  width: { base: '150px', xl: '260px' },
  height: { base: '30px', xl: '44px' },
  bg: 'accentAlt',
  clipPath: 'polygon(0 0, 100% 0, 82% 100%, 18% 100%)',
  marginTop: { base: '-10px', xl: '-18px' },
})

export function GameBall({ short, children }: { short?: boolean; children: ReactNode }) {
  return (
    <div className={wrap}>
      <div className={short ? ballShort : ballTall}>
        <BallShapes />
        <div className={paint}>
          <a href="/" aria-label="Home" className={markLink}>
            <BrandLockup variant="mark-only-md" mode="original" />
          </a>
          {children}
          <BallNav />
        </div>
      </div>
      <div className={cradle} aria-hidden="true" />
    </div>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0',
  zIndex: 9999,
  bg: 'bg',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const card = css({
  width: '1200px',
  height: '630px',
  flexShrink: 0,
  bg: 'field',
  color: 'fieldInk',
  display: 'flex',
  flexDirection: 'column',
  fontFamily: 'body',
})

const top = css({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  paddingTop: '56px',
  paddingInline: '56px',
})

const badge = css({
  fontSize: '18px',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  border: '2px solid',
  borderColor: 'fieldBorder',
  paddingTop: '8px',
  paddingInline: '12px',
  paddingBottom: '7px',
  lineHeight: '1',
})

const banner = css({
  marginTop: 'auto',
  bg: 'text',
  color: 'fieldInk',
  paddingTop: '84px',
  paddingInline: '56px',
  paddingBottom: '52px',
  clipPath: 'polygon(0 40px,100% 0,100% 100%,0 100%)',
})

const h1 = css({
  margin: '0',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: '160px',
  lineHeight: '0.86',
  letterSpacing: '-0.015em',
  textTransform: 'uppercase',
  color: 'fieldInk',
})

const word = css({ display: 'block' })

const role = css({
  marginTop: '18px',
  fontSize: '22px',
  fontWeight: 'bold',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  _before: { content: '""', width: '36px', height: '6px', bg: 'accent', flex: 'none' },
})

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <div className={top}>
          <BrandLockup variant="mark-only-md" mode="original" roleLine />
          <span className={badge}>2026</span>
        </div>
        <div className={banner}>
          <h1 className={h1}>
            {identity.name.split(' ').map((w) => (
              <span key={w} className={word}>
                {w}{' '}
              </span>
            ))}
          </h1>
          <div className={role}>{identity.role}</div>
        </div>
      </div>
    </div>
  )
}

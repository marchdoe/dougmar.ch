import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  top: '0',
  right: '0',
  bottom: '0',
  left: '0',
  zIndex: '9999',
  bg: 'bg',
  color: 'text',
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
})

const phrase = css({
  position: 'absolute',
  left: '72px',
  top: '228px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '200px',
  lineHeight: '0.86',
  letterSpacing: '0',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
})

const role = css({
  position: 'absolute',
  left: '240px',
  top: '436px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '48px',
  lineHeight: '1',
  whiteSpace: 'nowrap',
})

const mark = css({
  position: 'absolute',
  left: '1096px',
  top: '56px',
  width: 'max-content',
  lineHeight: '0',
  transform: 'translateX(-42.1%)',
})

function OgCard() {
  return (
    <div data-hung-head="" className={cover}>
      <div className={card}>
        <svg
          viewBox="0 0 1200 630"
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '0',
            top: '0',
            width: '1200px',
            height: '630px',
          })}
        >
          <g className={css({ fill: 'borderStrong' })}>
            <path d="M1095 90h2v310h-2z" />
            <path d="M72 400H1128V410H72Z" />
            <path d="M139 410h2v50h-2zM1011 410h2v30h-2z" />
            <circle cx="140" cy="506" r="48" />
          </g>
          <circle cx="1012" cy="506" r="78" className={css({ fill: 'field' })} />
        </svg>
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <h1 className={phrase}>Doug March</h1>
        <div className={role}>{identity.role}</div>
      </div>
    </div>
  )
}

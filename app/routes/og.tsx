import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { TreeSet } from '../components/generated/Trees'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const cover = css({
  position: 'fixed',
  inset: '0',
  zIndex: 9999,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bg: 'bg',
  color: 'text',
})

const card = css({
  position: 'relative',
  flexShrink: '0',
  width: '1200px',
  height: '630px',
  bg: 'bg',
})

const title = css({
  position: 'absolute',
  left: '64px',
  top: '56px',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: '164px',
  lineHeight: '0.88',
  letterSpacing: '-0.015em',
})

const role = css({
  position: 'absolute',
  left: '64px',
  top: '372px',
  margin: '0',
  fontSize: '28px',
  lineHeight: '1.3',
  fontWeight: '500',
})

const mark = css({
  position: 'absolute',
  left: '900px',
  bottom: '478px',
  transform: 'translateX(-42%)',
  lineHeight: '0',
})

const ridge = [
  'translate(-6 482) skewY(-3)',
  'translate(194 472) skewY(1)',
  'translate(394 474) skewY(-10)',
  'translate(594 440) skewY(-7)',
  'translate(960 414) skewY(4)',
  'translate(1140 430) skewY(12)',
]

function Mountain() {
  return (
    <svg
      viewBox="0 0 1200 630"
      fill="none"
      aria-hidden="true"
      className={css({ position: 'absolute', inset: '0', width: '1200px', height: '630px' })}
    >
      <path
        className={css({ stroke: 'borderStrong' })}
        d="M900 196C1000 200 1100 176 1200 130"
        strokeWidth="3"
      />
      <path className={css({ stroke: 'field' })} d="M900 190V148" strokeWidth="5" />
      <path
        className={css({ fill: 'field' })}
        d="M560 630L622 540L690 470L736 400L790 340L822 270L860 236L900 180L930 240L966 272L996 342L1056 404L1100 470L1200 560V630z"
      />
      <path
        className={css({ fill: 'fieldBorder' })}
        d="M900 180L930 240L966 272L996 342L1056 404L1100 470L980 450L960 400L920 370L934 310L902 280L914 236z"
      />
      <path
        className={css({ fill: 'surface' })}
        d="M0 520L200 506L420 510L640 474L860 440L1040 452L1200 490V630H0z"
      />
      <TreeSet shape="row" at={ridge} />
      <path
        className={css({ stroke: 'field' })}
        d="M880 420C850 500 940 550 900 650"
        strokeWidth="84"
      />
    </svg>
  )
}

function OgCard() {
  return (
    <div className={cover}>
      <div className={card}>
        <Mountain />
        <h1 className={title}>
          {identity.name.split(' ').map((word) => (
            <span key={word} className={css({ display: 'block' })}>
              {word}{' '}
            </span>
          ))}
        </h1>
        <p className={role}>{identity.role}</p>
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
      </div>
    </div>
  )
}

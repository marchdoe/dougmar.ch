import { css } from '../../../styled-system/css'
import { TreeSet } from './Trees'

const map = css({
  display: { base: 'block', xl: 'none' },
  width: '100%',
  height: 'auto',
  overflow: 'visible',
})
const snow = css({ fill: 'field' })
const shade = css({ fill: 'fieldBorder' })
const plum = css({ fill: 'surface' })
const cable = css({ stroke: 'borderStrong' })
const run = css({ stroke: 'field' })

const ridge = [
  'translate(-240 398) skewY(-3) scale(.6)',
  'translate(-122 391) skewY(-3) scale(.6)',
  'translate(-4 384) skewY(-4) scale(.6)',
  'translate(112 376) skewY(-7) scale(.6)',
  'translate(222 366) skewY(-7) scale(.6)',
  'translate(338 351) skewY(5) scale(.6)',
  'translate(456 359) skewY(5) scale(.6)',
  'translate(574 369) skewY(5) scale(.6)',
]

const woods = [
  'translate(-300 500) scale(.75)',
  'translate(-300 760) scale(.75)',
  'translate(-300 1010) scale(.75)',
  'translate(12 500) scale(.75)',
  'translate(10 740) scale(.75)',
  'translate(16 980) scale(.75)',
  'translate(340 470) scale(.75)',
  'translate(340 730) scale(.75)',
  'translate(340 980) scale(.75)',
]

const trailside = [
  'translate(44 489) skewY(12) scale(.8)',
  'translate(44 717) skewY(12) scale(.8)',
  'translate(44 945) skewY(12) scale(.8)',
  'translate(44 1173) skewY(12) scale(.8)',
  'translate(316 603) scale(-1 1) skewY(12) scale(.8)',
  'translate(316 831) scale(-1 1) skewY(12) scale(.8)',
  'translate(316 1059) scale(-1 1) skewY(12) scale(.8)',
]

export function PhoneMap() {
  return (
    <svg className={map} viewBox="0 0 360 1290" fill="none" aria-hidden="true">
      <path className={cable} d="M308 250C220 270 120 268 0 256L-700 150" strokeWidth="2" />
      <path className={run} d="M308 242V222" strokeWidth="3" />
      <path
        className={snow}
        d="M206 1200L206 384L224 352L240 330L262 300L284 270L308 238L322 262L340 280L360 306L390 330L416 364V1200z"
      />
      <path
        className={shade}
        d="M308 238L322 262L340 280L360 306L390 330L416 364L330 356L318 326L326 302L306 280z"
      />
      <path className={shade} d="M262 300L270 322L258 340L268 362L214 372L224 352L240 330z" />
      <path
        className={plum}
        d="M-700 440L0 402L60 397L150 388L232 377L290 366L360 360L1060 434V1290H-700z"
      />
      <TreeSet shape="row" at={ridge} />
      <TreeSet shape="field" at={woods} tone="understory" />
      <path className={run} d="M284 340C262 392 312 428 298 500" strokeWidth="40" />
      <path
        className={run}
        d="M34 452L326 514C360 522 360 558 326 566L34 628C0 636 0 672 34 680L326 742C360 750 360 786 326 794L34 856C0 864 0 900 34 908L326 970C360 978 360 1014 326 1022L34 1084C0 1092 0 1128 34 1136L326 1198C370 1210 330 1250 250 1300"
        strokeWidth="70"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <TreeSet shape="row" at={trailside} />
      <path
        className={snow}
        d="M-700 1266C-200 1244 60 1250 160 1258C260 1266 300 1248 360 1250C600 1254 900 1244 1060 1254V1292H-700z"
      />
    </svg>
  )
}

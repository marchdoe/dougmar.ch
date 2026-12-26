import { css } from '../../../styled-system/css'
import { TreeSet } from './Trees'

const map = css({
  display: { base: 'none', xl: 'block' },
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
  'translate(-602 876) skewY(-3)',
  'translate(-402 866) skewY(-3)',
  'translate(-202 855) skewY(-3)',
  'translate(-4 844) skewY(-10)',
  'translate(192 808) skewY(-13)',
  'translate(386 760) skewY(-23)',
  'translate(698 498) skewY(-4)',
  'translate(948 482) skewY(-3) scale(.5 1)',
  'translate(1034 470) skewY(24)',
  'translate(1230 558) skewY(16)',
  'translate(1428 616) skewY(9)',
  'translate(1628 648) skewY(9)',
  'translate(1828 680) skewY(9)',
  'translate(2028 712) skewY(9)',
]

const woods = [
  'translate(-440 960)',
  'translate(-440 1230)',
  'translate(-860 980)',
  'translate(-860 1230)',
  'translate(-20 890)',
  'translate(-20 1190)',
  'translate(230 1150)',
  'translate(420 1240)',
  'translate(380 850)',
  'translate(910 640)',
  'translate(930 860)',
  'translate(930 1070)',
  'translate(1440 720)',
  'translate(1440 990)',
  'translate(1440 1240)',
  'translate(1870 800)',
  'translate(1870 1100)',
]

const thickets = [
  'translate(600 680)',
  'translate(300 1410)',
  'translate(560 1420)',
  'translate(960 1330)',
  'translate(1130 1400)',
  'translate(1190 820)',
  'translate(1190 1030)',
  'translate(1190 1240)',
]

const trailside = [
  'translate(924 575) skewY(28)',
  'translate(1122 680) skewY(28) scale(.96)',
  'translate(924 783) skewY(28)',
  'translate(1122 888) skewY(28) scale(.96)',
  'translate(924 991) skewY(28)',
  'translate(1122 1096) skewY(28) scale(.96)',
  'translate(934 1210) skewY(28)',
  'translate(1130 1314) skewY(28) scale(.96)',
  'translate(722 728) scale(-1 1) skewY(28)',
  'translate(524 833) scale(-1 1) skewY(28)',
  'translate(722 920) scale(-1 1) skewY(28)',
  'translate(524 1025) scale(-1 1) skewY(28)',
  'translate(326 1130) scale(-1 1) skewY(28) scale(.5)',
  'translate(722 1176) scale(-1 1) skewY(28)',
  'translate(524 1281) scale(-1 1) skewY(28)',
  'translate(326 1386) scale(-1 1) skewY(28) scale(.5)',
]

const baseRows = ['translate(300 1470) scale(1.5)', 'translate(990 1464) scale(1.5)']
const baseClumps = ['translate(570 1462)']

function Trails() {
  return (
    <g className={run} strokeLinecap="round" strokeLinejoin="round">
      <path
        strokeWidth="118"
        d="M850 440C840 520 776 580 792 660C812 760 872 800 846 900C824 990 776 1040 800 1120C824 1220 900 1330 880 1540"
      />
      <path
        strokeWidth="92"
        d="M850 486L1330 741C1398 780 1386 880 1376 960C1366 1060 1400 1240 1372 1540M850 694L1330 949L1360 965M850 902L1330 1157L1366 1176M840 1108L1330 1368L1366 1387M790 640L330 885C226 944 166 1010 158 1110C148 1250 190 1370 170 1540M790 1088L250 1376L186 1410"
      />
      <path strokeWidth="128" d="M800 806L232 1108L198 1126" />
    </g>
  )
}

function Summit() {
  return (
    <>
      <path className={cable} d="M860 190C1010 196 1240 170 1440 96L2340 -300" strokeWidth="3" />
      <path className={run} d="M860 180V108" strokeWidth="5" />
      <path
        className={snow}
        d="M600 1500V690L622 610L640 556L704 452L728 392L776 330L800 262L826 232L860 176L888 236L920 268L946 336L1004 398L1036 462L1082 540V1500z"
      />
      <path
        className={shade}
        d="M860 176L888 236L920 268L946 336L1004 398L1036 462L1082 540L960 520L930 440L884 410L896 340L862 300L874 246z"
      />
      <path
        className={shade}
        d="M776 330L800 372L786 420L826 470L800 520L700 540L704 452L728 392z"
      />
    </>
  )
}

export function WideMap() {
  return (
    <svg className={map} viewBox="0 0 1440 1610" fill="none" aria-hidden="true">
      <Summit />
      <path
        className={plum}
        d="M-900 912L0 862L190 828L380 786L520 734L600 672L640 584L700 530L770 505L850 520L930 495L1010 482L1100 526L1230 584L1440 644L2340 786V1610H-900z"
      />
      <TreeSet shape="row" at={ridge} />
      <path
        className={plum}
        d="M584 668l10 28h-4l8.5 26h-29l8.5-26h-4zM600 640l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM614 606l10 28h-4l8.5 26h-29l8.5-26h-4zM632 578l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM646 544l10 28h-4l8.5 26h-29l8.5-26h-4zM664 526l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM682 500l10 28h-4l8.5 26h-29l8.5-26h-4z"
      />
      <TreeSet shape="field" at={woods} tone="understory" />
      <TreeSet shape="clump" at={thickets} tone="understory" />
      <Trails />
      <TreeSet shape="row" at={trailside} />
      <path
        className={snow}
        d="M-900 1540C-300 1480 120 1504 420 1522C760 1542 1040 1486 1440 1514C1800 1540 2100 1510 2340 1530V1612H-900z"
      />
      <TreeSet shape="row" at={baseRows} />
      <TreeSet shape="clump" at={baseClumps} />
    </svg>
  )
}

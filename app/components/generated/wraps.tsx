import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { Bow } from './Bow'

/* Size, grid seat and ribbon position of each box. --x is where the upright
   ribbon crosses, --w its width, --h the height of the printed ribbon. */
export type Wrap = {
  slug: string
  box: string
  title: string
  note: string
  secondRibbon?: boolean
  trim?: ReactNode
}

const noteBottom = css({
  gridRow: '3',
  alignSelf: 'end',
  paddingBottom: { base: '12px', md: '14px', xl: '20px' },
})

const noteBottomEnd = css({
  gridRow: '3',
  alignSelf: 'end',
  paddingBottom: { base: '12px', md: '14px', xl: '20px' },
  textAlign: { xl: 'right' },
})

const noteTop = css({
  gridRow: '1',
  alignSelf: 'start',
  paddingTop: { base: '12px', md: '14px', xl: '20px' },
})

const noteTopEnd = css({
  gridRow: '1',
  alignSelf: 'start',
  paddingTop: { base: '12px', md: '14px', xl: '20px' },
  textAlign: { xl: 'right' },
})

const boxBow = css({
  position: 'absolute',
  zIndex: '1',
  left: { base: '83%', xl: '84%' },
  top: '50%',
  width: { base: '132px', md: '230px', xl: '340px' },
  transform: 'translate(-50%, -50%)',
  pointerEvents: 'none',
})

export const WRAPS: Wrap[] = [
  {
    slug: 'spaceman',
    box: css({
      '--h': { base: '92px', md: '130px', xl: '168px' },
      '--w': { base: '52px', md: '90px', xl: '132px' },
      '--x': { base: '83%', xl: '84%' },
      height: { base: '252px', md: '300px', xl: 'auto' },
      gridColumn: { md: '1 / -1', xl: '1 / 8' },
      gridRow: { xl: '1 / 5' },
    }),
    title: css({
      fontSize: { base: '32px', md: '64px', xl: 'clamp(72px, 5.7vw, 82px)' },
      letterSpacing: { base: '-0.03em', xl: '-0.045em' },
    }),
    note: noteBottom,
    trim: (
      <span className={boxBow}>
        <Bow variant="small" />
      </span>
    ),
  },
  {
    slug: 'fishsticks',
    box: css({
      '--h': { base: '72px', xl: '116px' },
      '--w': { base: '44px', xl: '84px' },
      '--x': { base: '70%', xl: '80%' },
      height: { base: '190px', md: '240px', xl: 'auto' },
      gridColumn: { md: 'span 3', xl: '8 / 13' },
      gridRow: { xl: '1 / 4' },
    }),
    title: css({
      fontSize: { base: '28px', xl: 'clamp(52px, 4.2vw, 60px)' },
      letterSpacing: '-0.03em',
    }),
    note: noteTop,
  },
  {
    slug: '15th-club',
    box: css({
      '--h': { base: '72px', xl: '116px' },
      '--w': { base: '44px', xl: '84px' },
      '--x': { base: '84%', xl: '22%' },
      height: { base: '220px', md: '240px', xl: 'auto' },
      gridColumn: { md: 'span 3', xl: '8 / 13' },
      gridRow: { xl: '4 / 7' },
    }),
    title: css({
      fontSize: { base: '28px', xl: 'clamp(52px, 4.2vw, 60px)' },
      letterSpacing: '-0.03em',
      justifyContent: { xl: 'flex-end' },
    }),
    note: noteBottomEnd,
  },
  {
    slug: 'dougmar-ch',
    box: css({
      '--h': { base: '72px', md: '96px', xl: '136px' },
      '--w': { base: '34px', md: '48px', xl: '56px' },
      '--x': { base: '68%', xl: '13%' },
      height: { base: '210px', md: '240px', xl: 'auto' },
      gridColumn: { md: '1 / -1', xl: '1 / 8' },
      gridRow: { xl: '5 / 8' },
    }),
    title: css({
      fontSize: { base: '28px', md: '48px', xl: 'clamp(62px, 4.9vw, 70px)' },
      letterSpacing: { base: '-0.03em', xl: '-0.04em' },
      justifyContent: { xl: 'flex-end' },
    }),
    note: noteTopEnd,
    secondRibbon: true,
  },
  {
    slug: 'teeturn',
    box: css({
      '--h': { base: '72px', xl: '80px' },
      '--w': { base: '44px', xl: '48px' },
      '--x': { base: '60%', xl: '78%' },
      height: { base: '160px', md: '190px', xl: 'auto' },
      gridColumn: { md: 'span 3', xl: '1 / 4' },
      gridRow: { xl: '8 / 10' },
    }),
    title: css({
      fontSize: { base: '28px', xl: 'clamp(32px, 2.6vw, 36px)' },
      letterSpacing: '-0.03em',
    }),
    note: noteBottom,
  },
  {
    slug: 'politweets',
    box: css({
      '--h': { base: '72px', xl: '80px' },
      '--w': { base: '44px', xl: '56px' },
      '--x': { base: '82%', xl: '80%' },
      height: { base: '160px', md: '190px', xl: 'auto' },
      gridColumn: { md: 'span 3', xl: '4 / 8' },
      gridRow: { xl: '8 / 10' },
    }),
    title: css({
      fontSize: { base: '28px', xl: 'clamp(38px, 3.1vw, 44px)' },
      letterSpacing: '-0.03em',
    }),
    note: noteBottom,
  },
  {
    slug: 'twittertale',
    box: css({
      '--h': { base: '72px', xl: '116px' },
      '--w': { base: '44px', xl: '84px' },
      '--x': { base: '82%', xl: '80%' },
      height: { base: '180px', md: '190px', xl: 'auto' },
      gridColumn: { md: '1 / -1', xl: '8 / 13' },
      gridRow: { xl: '7 / 10' },
    }),
    title: css({
      fontSize: { base: '28px', xl: 'clamp(46px, 3.7vw, 52px)' },
      letterSpacing: '-0.03em',
    }),
    note: noteTop,
  },
]

import { css } from '../../../styled-system/css'

const sun = css({ fill: 'accent' })
const ink = css({ fill: 'field' })

/** The umbrella from above, tipped into the wind. */
export function CanopyWide({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 850" preserveAspectRatio="none" aria-hidden="true">
      <path
        className={css({ stroke: 'text' })}
        fill="none"
        strokeWidth={8}
        strokeLinecap="round"
        d="M1072 705l10 14M498 795.500l-8 15M159 645.500l-14 7M126 385l-15 -2M424.600 138l-9 -12M897 54l5 -14M1288.500 190l14 -7M1348 458l15 1"
      />
      <path className={sun} d="M660 256Q530 495 498 795.500Q770 712 1072 705Q925 425 660 256Z" />
      <path className={ink} d="M660 256Q530 495 498 795.500Q345 694 159 645.500Q325 415 660 256Z" />
      <path className={sun} d="M660 256Q325 415 159 645.500Q168 510 126 385Q330 262 660 256Z" />
      <path className={ink} d="M660 256Q330 262 126 385Q300 272 424.600 138Q530 180 660 256Z" />
      <path className={sun} d="M660 256Q530 180 424.600 138Q665 122 897 54Q765 135 660 256Z" />
      <path className={ink} d="M660 256Q765 135 897 54Q1080 142 1288.500 190Q1010 165 660 256Z" />
      <path
        className={sun}
        d="M660 256Q1010 165 1288.500 190Q1294 328 1348 458Q1040 305 660 256Z"
      />
      <path className={ink} d="M660 256Q1040 305 1348 458Q1190 566 1072 705Q925 425 660 256Z" />
      <path
        className={css({ fill: 'fieldInk' })}
        d="M1118 742c2 14 13 20 13 33a13 13 0 0 1 -26 0c0 -11 11 -17 13 -33ZM1386 492c2 11 10 16 10 26a10 10 0 0 1 -20 0c0 -9 8 -13 10 -26ZM1190 806c1 8 8 12 8 20a8 8 0 0 1 -16 0c0 -7 6 -10 8 -20ZM524 818c1 9 8 13 8 21a8 8 0 0 1 -16 0c0 -7 6 -11 8 -21Z"
      />
    </svg>
  )
}

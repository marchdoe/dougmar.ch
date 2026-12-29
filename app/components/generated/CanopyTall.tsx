import { css } from '../../../styled-system/css'

const sun = css({ fill: 'accent' })
const ink = css({ fill: 'field' })

/** The umbrella from above, redrawn for a phone. */
export function CanopyTall({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 360 590" preserveAspectRatio="none" aria-hidden="true">
      <path
        className={css({ stroke: 'text' })}
        fill="none"
        strokeWidth={5}
        strokeLinecap="round"
        d="M316 556l5 9M36 572l-4 9M6 330l-3 1M12 152l-5 -3M92 60l-3 -7M240 46l3 -7M340 148l5 -4M354 324l3 1"
      />
      <path className={sun} d="M166 226Q90 390 36 572Q176 536 316 556Q250 380 166 226Z" />
      <path className={ink} d="M166 226Q90 390 36 572Q26 448 6 330Q95 268 166 226Z" />
      <path className={sun} d="M166 226Q95 268 6 330Q18 240 12 152Q92 176 166 226Z" />
      <path className={ink} d="M166 226Q92 176 12 152Q60 112 92 60Q124 136 166 226Z" />
      <path className={sun} d="M166 226Q124 136 92 60Q166 66 240 46Q208 134 166 226Z" />
      <path className={ink} d="M166 226Q208 134 240 46Q282 104 340 148Q248 172 166 226Z" />
      <path className={sun} d="M166 226Q248 172 340 148Q338 236 354 324Q262 262 166 226Z" />
      <path className={ink} d="M166 226Q262 262 354 324Q328 440 316 556Q250 380 166 226Z" />
      <path
        className={css({ fill: 'fieldInk' })}
        d="M342 500c1 7 7 10 7 16a7 7 0 0 1 -14 0c0 -6 6 -9 7 -16ZM344 566c1 5 5 7 5 12a5 5 0 0 1 -10 0c0 -5 4 -7 5 -12Z"
      />
    </svg>
  )
}

import { css } from '../../../styled-system/css'

export function MissingProject() {
  return (
    <div>
      <h1
        className={css({
          textStyle: '4xl',
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariationSettings: "'wdth' 118",
          color: 'text',
        })}
      >
        Not in the grid
      </h1>
      <a
        href="/work"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '24px',
          fontWeight: 'bold',
          textDecoration: 'underline',
          textUnderlineOffset: '3px',
          textDecorationColor: 'accent',
        })}
      >
        See all the work
      </a>
    </div>
  )
}

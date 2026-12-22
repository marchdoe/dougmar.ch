import { css } from '../../../styled-system/css'
import { InteriorSheet } from './InteriorSheet'

export function MissingCase() {
  return (
    <InteriorSheet title="Not found">
      <p className={css({ fontSize: '18px', maxWidth: '46ch' })}>
        No player at that position.{' '}
        <a
          href="/work"
          className={css({
            fontWeight: 'bold',
            textDecoration: 'underline',
            textUnderlineOffset: '4px',
          })}
        >
          See the full depth chart
        </a>
        .
      </p>
    </InteriorSheet>
  )
}

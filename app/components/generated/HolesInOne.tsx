import { css, cx } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { tiles, wordType } from './Tiles'

const row = css({ '--c': '88px', display: 'flex', alignItems: 'center', gap: '16px' })

const caption = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '26px',
  lineHeight: '1.15',
})

export function HolesInOne() {
  return (
    <div className={row}>
      <span className={cx(wordType, css({ flex: 'none' }))}>
        {tiles(String(personal.holesInOne), 'lions')}
      </span>
      <span className={caption}>Holes in one</span>
    </div>
  )
}

import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const statement = css({
  fontSize: { base: '17px', xl: '19px' },
  lineHeight: '1.55',
  maxWidth: '34em',
})

// Mockup #D6E6F2 has no token; accentText is the nearest ink on the accent plaque.
const place = css({
  marginTop: '16px',
  fontSize: '12px',
  fontWeight: '600',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'accentText',
})

export function PlaqueStatement() {
  return (
    <>
      <p className={statement}>{identity.statement}</p>
      <div className={place}>Ashburn, Virginia</div>
    </>
  )
}

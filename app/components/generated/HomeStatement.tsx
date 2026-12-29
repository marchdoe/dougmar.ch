import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const statement = css({
  marginTop: { base: '44px', sm: '40px' },
  marginBottom: '0',
  marginLeft: { base: '20px', sm: '32px', lg: '48px' },
  marginRight: { base: '20px', sm: '32px' },
  fontSize: { base: '18px', sm: '20px' },
  lineHeight: '1.55',
  fontWeight: '500',
  maxWidth: { sm: '56ch' },
  '@media (min-width: 1360px)': {
    position: 'absolute',
    marginTop: '0',
    marginLeft: '0',
    marginRight: '0',
    left: 'calc(var(--c) * 12.3)',
    top: 'calc(var(--c) * 1.55)',
    width: 'calc(var(--c) * 3.7)',
    fontSize: 'clamp(17px, 1.25vw, 19px)',
    lineHeight: '1.5',
    maxWidth: 'none',
  },
})

export function HomeStatement() {
  return <p className={statement}>{identity.statement}</p>
}

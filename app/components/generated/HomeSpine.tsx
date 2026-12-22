import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { PhoneNav } from './PhoneNav'

const spine = css({
  display: 'block',
  xl: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    alignSelf: 'stretch',
    borderRightStyle: 'solid',
    borderRightWidth: '3px',
    borderRightColor: 'borderStrong',
    marginRight: '-22px',
    paddingRight: '20px',
  },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'hero',
  fontSize: { base: '72px', md: '104px', xl: 'clamp(72px, 6.6vw, 96px)' },
  lineHeight: { base: '0.92', xl: '1.04' },
  letterSpacing: '-0.015em',
  color: 'text',
  marginTop: { base: '28px', md: '36px', xl: '0' },
  xl: { writingMode: 'vertical-rl', marginLeft: '-4px' },
})

const role = css({
  display: { base: 'block', xl: 'none' },
  marginTop: '14px',
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

export function HomeSpine() {
  return (
    <div className={spine}>
      <h1 className={heading}>{identity.name}</h1>
      <p className={role}>{identity.role}</p>
      <PhoneNav />
    </div>
  )
}

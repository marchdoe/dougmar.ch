import { css } from '../../../styled-system/css'
import { identity, personal } from '../../content/about'
import { GiftTag } from './GiftTag'

const intro = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'minmax(0, 1fr) 240px',
    xl: 'minmax(0, 1fr) 400px',
  },
  alignItems: 'start',
  gap: { base: '32px', md: '40px', xl: '64px' },
  paddingInline: 'var(--rail)',
  paddingTop: { base: '36px', md: '56px', xl: '80px' },
})

const role = css({
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: { base: '20px', md: '24px' },
  lineHeight: '1.3',
  letterSpacing: '-0.015em',
  marginBottom: { base: '16px', xl: '24px' },
})

const standfirst = css({
  maxWidth: '45ch',
  fontSize: { base: '20px', md: '22px', xl: '28px' },
  lineHeight: '1.5',
})

const figure = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '96px', md: '120px', xl: '200px' },
  lineHeight: '1',
  letterSpacing: '-0.045em',
  color: 'accent',
})

const caption = css({
  display: 'block',
  marginTop: '12px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', xl: '28px' },
  lineHeight: '1.2',
  letterSpacing: '-0.02em',
})

export function AboutIntro() {
  return (
    <section className={intro}>
      <div>
        <p className={role}>{identity.role}</p>
        <p className={standfirst}>{identity.statement}</p>
      </div>
      <GiftTag>
        <span className={figure}>{personal.holesInOne}</span>
        <span className={caption}>holes in one</span>
      </GiftTag>
    </section>
  )
}

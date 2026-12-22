import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { PhoneNav } from './PhoneNav'

const sheet = css({
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
  paddingBottom: { base: '48px', xl: '72px' },
  xl: { display: 'grid', gridTemplateColumns: '120px 1fr', columnGap: '40px', paddingTop: '16px' },
})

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
  textStyle: '4xl',
  fontSize: { base: '40px', md: '72px', xl: 'clamp(56px, 5vw, 80px)' },
  lineHeight: { base: '0.95', xl: '1.04' },
  letterSpacing: '-0.015em',
  color: 'text',
  marginTop: { base: '28px', md: '36px', xl: '0' },
  xl: { writingMode: 'vertical-rl', whiteSpace: 'nowrap', marginLeft: '-4px' },
})

export function InteriorSheet({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={sheet}>
      <div className={spine}>
        <h1 className={heading}>{title}</h1>
        <PhoneNav />
      </div>
      <div className={css({ minWidth: '0', marginTop: { base: '32px', xl: '0' } })}>{children}</div>
    </div>
  )
}

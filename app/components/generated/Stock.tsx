import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

// Card shell. The mockup's 0 2px 0 #8D969D shadow is drawn as a bottom rule in `border`, the nearest token.
const shell = css({
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  bg: 'surface',
  borderRadius: 'md',
  padding: { base: '9px', sm: '12px' },
  borderBottom: '2px solid',
  borderBottomColor: 'border',
})

const stock = css({
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  bg: 'surface',
  color: 'text',
  border: '2px solid',
  borderColor: 'borderStrong',
  borderRadius: 'sm',
})

const strip = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '12px',
  bg: 'text',
  color: 'fieldInk',
  paddingBlock: '9px',
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
})

// #C9D3DA has no token; fieldInkMuted is the nearest.
const stripEnd = css({ color: 'fieldInkMuted', textAlign: 'right' })

const lab = css({
  marginBottom: '6px',
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'textFaint',
})

const section = css({
  paddingTop: '5',
  paddingBottom: '5',
  borderTop: '2px solid',
  borderTopColor: 'borderStrong',
})

const head = css({
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  fontSize: { base: '26px', sm: '32px', xl: '40px' },
  lineHeight: '1',
  color: 'text',
  marginBottom: '4',
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
})

const padded = css({ paddingInline: { base: '12px', sm: '18px', xl: '22px' } })

export function CardShell({ children }: { children: ReactNode }) {
  return <div className={shell}>{children}</div>
}

export function StockCard({ children }: { children: ReactNode }) {
  return (
    <CardShell>
      <div className={stock}>{children}</div>
    </CardShell>
  )
}

export function Strip({ left, right }: { left: string; right: string }) {
  return (
    <div className={strip}>
      <span>{left}</span>
      <span className={stripEnd}>{right}</span>
    </div>
  )
}

export function Lab({ children }: { children: ReactNode }) {
  return <div className={lab}>{children}</div>
}

export function StockSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={section}>
      <h2 className={head}>{title}</h2>
      {children}
    </section>
  )
}

export function Padded({ children }: { children: ReactNode }) {
  return <div className={padded}>{children}</div>
}

import { css } from '../../../styled-system/css'
import { cell, label } from './styles'

type Sheet = { n: string; label: string; href: string }

export const homeSheets: Sheet[] = [
  { n: 'Sheet 2', label: 'Work', href: '/work' },
  { n: 'Sheet 3', label: 'About', href: '/about' },
]

export const interiorSheets: Sheet[] = [
  { n: 'Sheet 1', label: 'Index', href: '/' },
  { n: 'Sheet 2', label: 'Work', href: '/work' },
  { n: 'Sheet 3', label: 'About', href: '/about' },
]

const navBase = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1px',
  bg: 'borderStrong',
  minWidth: '0px',
})

const sheetCell = css({
  flexGrow: 1,
  flexBasis: { base: '40%', md: '100%' },
  minWidth: '0px',
  minHeight: '112px',
  containerType: 'inline-size',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  _hover: { bg: 'surface' },
})

const sheetAcross = css({
  flexGrow: 1,
  flexBasis: { base: '40%', md: '30%' },
  minWidth: '0px',
  minHeight: '112px',
  containerType: 'inline-size',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  _hover: { bg: 'surface' },
})

const go = css({
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: { base: 'min(token(fontSizes.xl), 21cqi)', md: 'min(token(fontSizes.2xl), 21cqi)' },
  lineHeight: '1',
  gap: '8px',
  letterSpacing: 'tight',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  minWidth: '0px',
})

const arrow = css({ fontStyle: 'normal', fontWeight: 'normal', fontSize: '0.7em' })

type Props = { sheets: Sheet[]; className: string; across?: boolean }

export function SheetNav({ sheets, className, across }: Props) {
  return (
    <nav aria-label="Sheets" className={`${navBase} ${className}`}>
      {sheets.map((s) => (
        <a key={s.href} href={s.href} className={`${cell} ${across ? sheetAcross : sheetCell}`}>
          <span className={label}>{s.n}</span>
          <span className={go}>
            <span>{s.label}</span>
            <span className={arrow}>→</span>
          </span>
        </a>
      ))}
    </nav>
  )
}

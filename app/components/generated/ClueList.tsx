import { css } from '../../../styled-system/css'
import { answers } from './answers'

const list = css({
  listStyle: 'none',
  padding: '0',
  marginTop: { base: '44px', sm: '48px' },
  marginBottom: { base: '56px', sm: '64px' },
  marginLeft: { base: '20px', sm: '32px', lg: '48px' },
  marginRight: { base: '20px', sm: '32px', lg: '48px' },
  display: { base: 'block', sm: 'grid' },
  gridTemplateColumns: { sm: '1fr 1fr' },
  columnGap: { sm: '40px' },
  borderTopWidth: { base: '3px', sm: '0' },
  borderTopStyle: 'solid',
  borderTopColor: 'borderStrong',
  '@media (min-width: 1360px)': {
    position: 'absolute',
    marginTop: '0',
    marginBottom: '0',
    marginLeft: '0',
    marginRight: '0',
    left: 'calc(var(--c) * 3.5)',
    top: 'calc(var(--c) * 12.3)',
    width: 'calc(var(--c) * 7.1)',
    columnGap: '28px',
    gridTemplateRows: 'repeat(4, auto)',
    gridAutoFlow: 'column',
    '& li:nth-child(4) a, & li:nth-child(7) a': { borderBottomWidth: '0' },
  },
})

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr auto', lg: '84px 1fr auto' },
  alignItems: 'baseline',
  columnGap: '16px',
  rowGap: '0',
  paddingTop: '12px',
  paddingBottom: '12px',
  minHeight: '52px',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  '&:hover b': {
    textDecoration: 'underline',
    textDecorationThickness: '3px',
    textUnderlineOffset: '4px',
  },
  '@media (min-width: 1360px)': {
    gridTemplateColumns: '76px 1fr',
    paddingTop: '7px',
    paddingBottom: '8px',
    minHeight: '44px',
    columnGap: '12px',
  },
})

const reference = css({
  display: { base: 'none', lg: 'block' },
  fontSize: '16px',
  color: 'textMuted',
  '@media (min-width: 1360px)': { gridRow: '1 / 3', fontSize: '15px', fontWeight: '500' },
})

const title = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '26px',
  lineHeight: '1.1',
  fontVariantNumeric: 'lining-nums',
})

const meta = css({ fontSize: '15px', color: 'textMuted', fontWeight: '500' })

export function ClueList() {
  return (
    <ol className={list}>
      {answers.map((answer) => (
        <li key={answer.slug}>
          <a href={answer.href} className={row}>
            <span className={reference}>{answer.clue}</span>
            <b className={title}>{answer.title}</b>
            <span className={meta}>{answer.meta}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

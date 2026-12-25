import { css } from '../../../styled-system/css'

const section = css({ marginTop: { base: '64px', xl: '96px' } })

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '28px', xl: '36px' },
  lineHeight: '1.15',
  letterSpacing: '-0.03em',
  marginBottom: '20px',
})

const list = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  listStyle: 'none',
  margin: '0px',
  padding: '0px',
  '& > li': {
    paddingInline: '16px',
    paddingBlock: '10px',
    bg: 'bgAlt',
    color: 'text',
    fontSize: '16px',
    lineHeight: '1.4',
    fontWeight: '600',
  },
})

export function StackList({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <section className={section}>
      <h2 className={heading}>Built with</h2>
      <ul className={list}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

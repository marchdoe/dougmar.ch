import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { TrailSymbol } from './TrailSymbol'

const kinds = ['Experiment', 'AI', 'SaaS', 'Founder'].map((type) => ({
  type,
  count: projects.filter((project) => project.type === type).length,
}))

const inner = css({
  maxWidth: { base: '600px', xl: '1440px' },
  marginInline: 'auto',
  paddingInline: { base: '20px', xl: '64px' },
  paddingTop: { base: '4px', xl: '0' },
  paddingBottom: { base: '44px', xl: '52px' },
})

const list = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr 1fr', sm: 'repeat(4, auto)' },
  justifyContent: { sm: 'space-between' },
  rowGap: '18px',
  columnGap: '20px',
  margin: '0',
  padding: '0',
  paddingTop: { base: '22px', xl: '32px' },
  listStyle: 'none',
  borderTop: '3px solid',
  borderTopColor: 'fieldInk',
})

const item = css({
  display: 'flex',
  alignItems: 'center',
  gap: { base: '12px', xl: '16px' },
  fontSize: { base: '16px', xl: '20px' },
  fontWeight: '500',
})

const symbol = css({ height: { base: '24px', xl: '36px' }, width: 'auto' })

const tally = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '20px', xl: '32px' },
  lineHeight: '1',
})

export function Legend() {
  return (
    <section className={css({ position: 'relative', bg: 'field', color: 'fieldInk' })}>
      <div className={inner}>
        <ul className={list}>
          {kinds.map(({ type, count }) => (
            <li key={type} className={item}>
              <TrailSymbol type={type} className={symbol} />
              <span>{type}</span>
              <span className={tally}>{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { css, cx } from '../../../styled-system/css'
import { capClass } from './cap'

type Fact = { label: string; value: string }

export function RailList({ facts }: { facts: Fact[] }) {
  return (
    <dl className={css({ display: 'flex', flexDirection: 'column', gap: '20px' })}>
      {facts
        .filter((fact) => fact.value !== '')
        .map((fact) => (
          <div
            key={fact.label}
            className={css({
              borderTop: '3px solid',
              borderTopColor: 'borderStrong',
              paddingTop: '10px',
            })}
          >
            <dt className={cx(capClass, css({ color: 'textMuted', marginBottom: '4px' }))}>
              {fact.label}
            </dt>
            <dd
              className={css({
                fontFamily: 'display',
                fontWeight: '700',
                fontSize: { base: '22px', xl: '24px' },
                lineHeight: '1.15',
                letterSpacing: '-0.015em',
              })}
            >
              {fact.value}
            </dd>
          </div>
        ))}
    </dl>
  )
}

import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Bracketed } from './Bracketed'
import { Dim } from './Dim'
import { SpecList } from './SpecList'

export function AboutHead() {
  return (
    <section
      className={css({
        marginTop: { base: '28px', md: '32px' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', xl: 'repeat(12, minmax(0, 1fr))' },
        gap: { base: '32px', xl: '24px' },
        alignItems: 'start',
      })}
    >
      <div className={css({ gridColumn: { xl: '1 / span 7' }, minWidth: '0px' })}>
        <div className={css({ display: 'inline-block', maxWidth: '100%' })}>
          <Dim>h1, Space Mono Bold</Dim>
          <h1
            className={css({
              margin: '0px',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: { base: '3xl', xl: '4xl' },
              lineHeight: '1',
              letterSpacing: '-0.04em',
              color: 'text',
            })}
          >
            About
          </h1>
        </div>
        <div className={css({ marginTop: '6' })}>
          <Bracketed>
            <p
              className={css({
                margin: '0px',
                fontSize: 'lede',
                lineHeight: '1.55',
                maxWidth: '60ch',
              })}
            >
              {identity.statement}
            </p>
          </Bracketed>
        </div>
      </div>
      <div className={css({ gridColumn: { xl: '9 / span 4' } })}>
        <SpecList
          rows={[
            { label: 'Name', value: identity.name },
            { label: 'Role', value: identity.role },
          ]}
        />
      </div>
    </section>
  )
}

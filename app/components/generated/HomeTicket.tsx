import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Gates } from './Gates'
import { HomeStub } from './HomeStub'
import { ticketGrid } from './styles'
import { TicketTop } from './TicketTop'

const gates = [
  { href: '/work', label: 'Gate A', name: 'Work' },
  { href: '/about', label: 'Gate B', name: 'About' },
]

export function HomeTicket() {
  return (
    <section aria-label={identity.name}>
      <article className={ticketGrid}>
        <div
          className={css({
            bg: 'field',
            color: 'fieldInk',
            position: 'relative',
            minWidth: '0',
            paddingTop: { base: '22px', md: '32px', xl: '36px' },
            paddingBottom: { base: '24px', md: '32px', xl: '40px' },
            paddingInline: { base: '20px', md: '40px', xl: '56px' },
            display: { base: 'flex', xl: 'grid' },
            flexDirection: 'column',
            gridTemplateColumns: { xl: 'minmax(0, 1fr) minmax(0, 1fr)' },
            gridTemplateRows: { xl: 'auto auto 1fr auto' },
            columnGap: { xl: '48px' },
            borderRightWidth: { base: '0', xl: '2px' },
            borderRightStyle: 'dashed',
            borderRightColor: 'fieldBorder',
          })}
        >
          <TicketTop>
            <b className={css({ color: 'accentAlt', fontWeight: 'bold' })}>Admit one</b>
            <span>Fri 18 Dec 2026 · Aldie, VA · 31°F clear</span>
          </TicketTop>
          <h1
            className={css({
              width: 'fit-content',
              maxWidth: '100%',
              fontFamily: 'display',
              fontWeight: 'normal',
              fontSize: { base: '72px', md: '104px', xl: '160px' },
              lineHeight: { base: '0.92', xl: '0.86' },
              letterSpacing: '-0.015em',
              marginTop: { base: '28px', md: '44px', xl: '56px' },
              marginBottom: { base: '14px', md: '16px', xl: '30px' },
              color: 'fieldInk',
              gridColumn: { xl: '1 / 3' },
              animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '0ms',
            })}
          >
            {identity.name}
          </h1>
          <div
            className={css({
              fontSize: { base: '13px', md: '14px', xl: '20px' },
              fontWeight: 'bold',
              letterSpacing: { base: '0.12em', xl: '0.1em' },
              textTransform: 'uppercase',
              lineHeight: '1.3',
              color: 'accentAlt',
              marginBottom: { base: '18px', xl: '0' },
              gridColumn: { xl: '1' },
              alignSelf: { xl: 'start' },
              animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '80ms',
            })}
          >
            {identity.role}
          </div>
          <p
            className={css({
              fontSize: { base: '16px', md: '17px', xl: '18px' },
              lineHeight: { base: '1.55', xl: '1.6' },
              color: 'fieldInk',
              maxWidth: { base: '34em', xl: '32em' },
              gridColumn: { xl: '2' },
              gridRow: { xl: '3 / 5' },
              alignSelf: { xl: 'start' },
              animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '160ms',
            })}
          >
            {identity.statement}
          </p>
          <Gates
            items={gates}
            className={css({
              marginTop: { base: '24px', xl: '0' },
              maxWidth: { md: '520px', xl: 'none' },
              gridColumn: { xl: '1' },
              gridRow: { xl: '4' },
              alignSelf: { xl: 'end' },
            })}
          />
        </div>
        <HomeStub />
      </article>
    </section>
  )
}

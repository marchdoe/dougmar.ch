import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { AboutFacts } from './AboutFacts'
import { Capabilities } from './Capabilities'
import { InteriorTicket } from './InteriorTicket'
import { splitLead } from './text'
import { TicketTop } from './TicketTop'

const statement = splitLead(identity.statement)

function AboutBody() {
  return (
    <>
      <TicketTop>
        <b className={css({ color: 'accentAlt', fontWeight: 'bold' })}>Admit one</b>
        <span>{identity.name}</span>
        <span>{identity.role}</span>
      </TicketTop>
      <h1
        className={css({
          fontFamily: 'display',
          textStyle: '4xl',
          fontWeight: 'normal',
          color: 'fieldInk',
          marginTop: { base: '28px', md: '44px' },
          marginBottom: '16px',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        About
      </h1>
      <p
        className={css({
          fontFamily: 'display',
          textStyle: 'xl',
          color: 'fieldInk',
          maxWidth: '22em',
          marginBottom: '20px',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        {statement.lead}
      </p>
      {statement.rest ? (
        <p
          className={css({
            fontSize: { base: '16px', md: '17px' },
            lineHeight: '1.55',
            maxWidth: '34em',
            color: 'fieldInk',
          })}
        >
          {statement.rest}
        </p>
      ) : null}
      <Capabilities />
    </>
  )
}

export function AboutTicket() {
  return <InteriorTicket body={<AboutBody />} stub={<AboutFacts />} />
}

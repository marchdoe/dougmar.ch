import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Label } from './Label'

type Project = (typeof projects)[number]
type Client = NonNullable<Project['clients']>[number]

function ClientChip({ client }: { client: Client }) {
  return (
    <span
      className={css({
        flex: '0 0 auto',
        width: { base: '112px', md: '176px' },
        height: { base: '48px', md: '64px' },
        bg: 'text',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: { base: '7px', md: '9px' },
        paddingInline: { base: '10px', md: '16px' },
      })}
    >
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          className={css({
            display: 'block',
            maxWidth: '100%',
            maxHeight: { base: '34px', md: '46px' },
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
          })}
        />
      ) : (
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            // a name in a 112px phone chip clipped at md; xs fits the longest (Jeffrey Zeldman)
            fontSize: { base: 'xs', md: 'md' },
            lineHeight: '1.05',
            textAlign: 'center',
            color: 'surface',
            letterSpacing: 'wide',
            textTransform: 'uppercase',
          })}
        >
          {client.name}
        </span>
      )}
    </span>
  )
}

export function ClientRoster({ clients, href }: { clients: Client[]; href: string }) {
  if (clients.length === 0) return null
  return (
    <div
      className={css({
        width: '100%',
        marginTop: '34px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
      })}
    >
      <Label
        className={css({
          textAlign: 'right',
          color: 'textFaint',
          paddingTop: '14px',
          paddingBottom: '8px',
        })}
      >
        Clients
      </Label>
      {clients.map((client) => (
        <a
          key={client.name}
          href={href}
          className={css({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: { base: '14px', md: '20px' },
            paddingBlock: '12px',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'border',
            '&:hover [data-cname]': { color: 'accentAlt' },
          })}
        >
          <span
            data-cname=""
            className={css({
              flex: '1 1 auto',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              fontSize: { base: '21px', lg: '33px' },
              lineHeight: 'tight',
              color: 'text',
              minWidth: '0',
              textAlign: 'right',
              overflowWrap: 'normal',
              transition: 'color 120ms ease',
            })}
          >
            {client.name}
          </span>
          <ClientChip client={client} />
        </a>
      ))}
    </div>
  )
}

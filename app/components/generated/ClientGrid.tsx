import { css } from '../../../styled-system/css'
import { SectionHead } from './SectionHead'

type Client = { name: string; logo?: string }

const grid = css({
  gridColumn: '1 / -1',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1px',
  bg: 'borderStrong',
  minWidth: '0px',
})

const tile = css({
  flexGrow: 1,
  flexBasis: { base: '40%', md: '22%' },
  minHeight: { base: '104px', xl: '128px' },
  bg: 'bgAlt',
  color: 'text',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4',
})

const logo = css({ maxWidth: '100%', maxHeight: '56px', width: 'auto', height: 'auto' })

const name = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: { base: 'base', md: 'lg' },
  textAlign: 'center',
})

export function ClientGrid({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null
  return (
    <>
      <SectionHead title="Clients" meta={`${clients.length} clients`} />
      <div className={grid}>
        {clients.map((c) => (
          <div key={c.name} className={tile}>
            {c.logo ? (
              <img src={c.logo} alt={c.name} loading="lazy" className={logo} />
            ) : (
              <span className={name}>{c.name}</span>
            )}
          </div>
        ))}
      </div>
    </>
  )
}

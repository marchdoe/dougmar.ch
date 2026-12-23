import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Dateline } from './Dateline'
import { Folio } from './Folio'
import { MarkEar } from './MarkEar'

export function InteriorMasthead({ page }: { page: string }) {
  return (
    <header>
      <Dateline mid={page} />
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: 'auto 1fr' },
          justifyItems: { base: 'center', md: 'stretch' },
          alignItems: 'center',
          gap: { base: '10px', md: '24px' },
          paddingTop: '16px',
          paddingBottom: '14px',
        })}
      >
        <MarkEar />
        <div
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: '3xl',
            lineHeight: '0.9',
            letterSpacing: 'tight',
            textAlign: 'center',
            color: 'text',
          })}
        >
          {identity.name}
        </div>
      </div>
      <Folio />
    </header>
  )
}

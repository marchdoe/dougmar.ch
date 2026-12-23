import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Dateline } from './Dateline'
import { Folio } from './Folio'
import { MarkEar } from './MarkEar'
import { WeatherEar } from './WeatherEar'

export function HomeMasthead() {
  return (
    <header>
      <Dateline mid="No. 357 · Aldie, Virginia" home />
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', xl: '250px 1fr 250px' },
          justifyItems: 'center',
          alignItems: { xl: 'stretch' },
          textAlign: 'center',
          paddingTop: { base: '12px', xl: '22px' },
          paddingBottom: { base: '10px', xl: '16px' },
          gap: { base: '8px', xl: '10px' },
        })}
      >
        <MarkEar edition />
        {/* mockup sizes the nameplate at 81px at 360 and 160px at 1440; one text node, min-content stacks the two words */}
        <h1
          className={css({
            fontFamily: 'display',
            fontSize: { base: '81px', xl: '160px' },
            fontWeight: 'bold',
            lineHeight: '0.86',
            letterSpacing: 'tight',
            color: 'text',
            textAlign: 'center',
            textTransform: 'none',
            width: 'min-content',
            maxWidth: '100%',
            alignSelf: { xl: 'center' },
            justifySelf: 'center',
            paddingBottom: { base: '6px', xl: '8px' },
            paddingInline: { xl: '20px' },
          })}
        >
          {identity.name}
        </h1>
        <WeatherEar />
      </div>
      <Folio />
    </header>
  )
}

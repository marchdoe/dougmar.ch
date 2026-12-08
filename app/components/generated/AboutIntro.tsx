import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { SignalStamp } from './SignalStamp'

const sideCls = css({ alignSelf: { lg: 'start' } })

export function AboutIntro() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingInline: { base: '4', md: '6', xl: '8' },
        paddingTop: { base: '4', md: '5' },
        paddingBottom: { base: '6', md: '8' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: 'minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr)' },
        gap: { base: '5', lg: '6' },
        alignItems: 'center',
      })}
    >
      <div className={sideCls}>
        <SignalStamp label="Role" values={[identity.role]} />
      </div>
      <h1
        className={css({
          fontFamily: 'body',
          fontWeight: 'normal',
          textStyle: 'lede',
          lineHeight: 'loose',
          color: 'text',
          textAlign: { base: 'left', lg: 'center' },
          maxWidth: '60ch',
          marginInline: 'auto',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {identity.statement}
      </h1>
      <div className={css({ alignSelf: { lg: 'start' }, textAlign: { lg: 'right' } })}>
        <SignalStamp label="Contact" values={[]} />
        <a
          href={`mailto:${identity.email}`}
          className={css({
            textStyle: 'sm',
            fontWeight: 'bold',
            minHeight: '44px',
            display: 'inline-flex',
            alignItems: 'center',
            overflowWrap: 'anywhere',
          })}
        >
          {identity.email}
        </a>
      </div>
    </section>
  )
}

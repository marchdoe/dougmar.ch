import { css } from '../../../styled-system/css'
import { DiscB } from './Discs'
import { LabelB } from './LabelB'
import { TrackSide } from './Tracklist'
import { sideATracks, sideBTracks } from './tracks'

export function SideB() {
  return (
    <section
      className={css({
        borderTop: '3px solid',
        borderTopColor: 'borderStrong',
        display: { base: 'flex', xl: 'block' },
        flexDirection: 'column',
        position: 'relative',
        height: { xl: '980px' },
        overflow: { xl: 'hidden' },
      })}
    >
      <div
        className={css({
          paddingTop: { base: '28px', md: '56px', xl: '0' },
          paddingInline: { base: '16px', md: '32px', xl: '0' },
          paddingBottom: { base: '12px', md: '8px', xl: '0' },
          display: { base: 'block', md: 'grid', xl: 'block' },
          gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1fr)' },
          columnGap: { md: '40px' },
          position: { base: 'static', xl: 'absolute' },
          right: { xl: '64px' },
          top: { xl: '96px' },
          width: { xl: '580px' },
          zIndex: { xl: '2' },
        })}
      >
        <TrackSide
          title="Side A"
          resultLabel={'Pistons,\u00A0Fri 18 Dec'}
          result="W 118–109"
          tracks={sideATracks}
        />
        <TrackSide
          title="Side B"
          resultLabel={'Red Wings,\u00A0Fri 18 Dec'}
          result="L 2–5"
          tracks={sideBTracks}
        />
      </div>
      <DiscB>
        <LabelB />
      </DiscB>
    </section>
  )
}

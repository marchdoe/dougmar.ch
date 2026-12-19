import { css } from '../../../styled-system/css'
import { DiscA } from './Discs'
import { HomeContents, HomeNotes } from './HomeRail'
import { LabelA } from './LabelA'
import { Score } from './Score'
import { homeLinks, TopBar } from './TopBar'

export function SideA() {
  return (
    <section
      className={css({
        display: { base: 'flex', xl: 'block' },
        flexDirection: 'column',
        position: 'relative',
        height: { xl: '900px' },
        overflow: { xl: 'hidden' },
      })}
    >
      <div
        className={css({
          position: { base: 'static', xl: 'absolute' },
          left: { xl: '64px' },
          top: { xl: '60px' },
          width: { xl: '360px' },
          zIndex: { xl: '2' },
        })}
      >
        <TopBar label="Sat 19 Dec 2026" links={homeLinks} />
      </div>
      <DiscA>
        <LabelA midLeft="Side A" midRight="45 rpm">
          <Score tone="a" label="Pistons" value="118–109" />
        </LabelA>
      </DiscA>
      <HomeContents />
      <HomeNotes />
    </section>
  )
}

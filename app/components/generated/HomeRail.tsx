import { css, cx } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { capClass } from './cap'
import { sideATracks, sideBTracks, yearRange } from './tracks'

export function HomeContents() {
  const sides = [
    {
      label: 'Side A',
      main: `A1 to A${sideATracks.length}, ${yearRange(sideATracks)}`,
      sub: 'Pistons W 118–109',
    },
    {
      label: 'Side B',
      main: `B1 to B${sideBTracks.length}, ${yearRange(sideBTracks)}`,
      sub: 'Red Wings L 2–5',
    },
  ]
  return (
    <dl
      className={css({
        display: { base: 'none', xl: 'flex' },
        flexDirection: 'column',
        gap: '24px',
        position: 'absolute',
        left: '64px',
        top: '300px',
        width: '340px',
        zIndex: '2',
      })}
    >
      {sides.map((side) => (
        <div
          key={side.label}
          className={css({
            borderTop: '3px solid',
            borderTopColor: 'borderStrong',
            paddingTop: '10px',
          })}
        >
          <dt className={cx(capClass, css({ color: 'textMuted', marginBottom: '4px' }))}>
            {side.label}
          </dt>
          <dd
            className={css({
              fontFamily: 'display',
              fontWeight: '700',
              fontSize: '28px',
              lineHeight: '1.1',
              letterSpacing: '-0.015em',
            })}
          >
            {side.main}
          </dd>
          <dd
            className={css({
              fontFamily: 'body',
              fontSize: '16px',
              fontWeight: '600',
              marginTop: '4px',
            })}
          >
            {side.sub}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function HomeNotes() {
  return (
    <div
      className={css({
        paddingTop: { base: '22px', md: '36px', xl: '0' },
        paddingInline: { base: '16px', md: '32px', xl: '0' },
        paddingBottom: { base: '40px', md: '64px', xl: '0' },
        display: { base: 'block', md: 'grid', xl: 'block' },
        gridTemplateColumns: { md: '180px minmax(0, 1fr)' },
        columnGap: { md: '24px' },
        position: { base: 'static', xl: 'absolute' },
        left: { xl: '64px' },
        bottom: { xl: '64px' },
        width: { xl: '340px' },
        zIndex: { xl: '2' },
      })}
    >
      <div className={cx(capClass, css({ color: 'textMuted', marginBottom: '10px' }))}>
        Liner notes
      </div>
      <p
        className={css({
          fontSize: { base: '16px', md: '18px', xl: '17px' },
          lineHeight: '1.6',
          maxWidth: '36em',
        })}
      >
        {identity.statement}
      </p>
    </div>
  )
}

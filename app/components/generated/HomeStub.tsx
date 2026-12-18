import { css, cx } from '../../../styled-system/css'
import { lbl } from './styles'
import { Stub } from './Stub'

export function HomeStub() {
  return (
    <Stub tilt>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr) auto', md: 'minmax(0, 1fr)' },
          gridTemplateRows: { md: 'auto 1fr auto auto' },
          columnGap: '16px',
          alignItems: { base: 'end', md: 'start' },
          height: { md: '100%' },
        })}
      >
        <span
          className={cx(
            lbl,
            css({
              gridColumn: { base: '1 / 3', md: '1' },
              color: 'fieldInkMuted',
              display: 'flex',
              flexDirection: { base: 'row', md: 'column' },
              justifyContent: 'space-between',
              gap: { base: '12px', md: '4px' },
              marginBottom: { base: '6px', md: '0' },
            })
          )}
        >
          <span>Thu 17 Dec</span>
          <span>Final, NHL</span>
        </span>
        <span
          className={css({
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            alignSelf: { md: 'end' },
            marginTop: { md: '28px' },
          })}
        >
          <span
            className={css({
              fontFamily: 'display',
              fontSize: { base: '28px', xl: '40px' },
              lineHeight: '1',
              color: 'fieldInk',
            })}
          >
            Red Wings
          </span>
          <span className={cx(lbl, css({ color: 'accentAlt' }))}>Win</span>
        </span>
        <span
          className={css({
            fontFamily: 'display',
            fontSize: { base: '72px', md: '112px', xl: '150px' },
            lineHeight: '0.82',
            color: 'accentAlt',
            letterSpacing: '-0.02em',
            fontVariantNumeric: 'lining-nums',
            marginTop: { md: '10px' },
          })}
        >
          4–1
        </span>
        <span
          className={cx(
            lbl,
            css({
              display: { base: 'none', md: 'block' },
              color: 'fieldInkMuted',
              marginTop: '22px',
              paddingTop: '12px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'fieldBorder',
            })
          )}
        >
          Day 352 of 365
        </span>
      </div>
    </Stub>
  )
}

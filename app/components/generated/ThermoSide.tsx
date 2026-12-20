import { css } from '../../../styled-system/css'
import { Conditions } from './Conditions'
import { HeroNav } from './HeroNav'

export function ThermoSide() {
  return (
    <div className={css({ position: 'relative', height: { base: '420px', sm: '600px' } })}>
      <Conditions
        full={false}
        className={css({
          rowGap: '8px',
          columnGap: '10px',
          gridTemplateColumns: '1fr 1fr',
          maxWidth: { sm: '420px' },
        })}
      />
      <span
        className={css({
          position: 'absolute',
          left: '0',
          top: 'calc(24px + (100% - 148px) * 0.55 - 52px)',
          fontSize: '12px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'accentAlt',
          fontWeight: '600',
        })}
      >
        Freezing
        <br />
        32°F
      </span>
      <div
        className={css({
          position: 'absolute',
          left: { base: '-58px', sm: '-74px' },
          right: '0',
          top: 'calc(24px + (100% - 148px) * 0.58 - 1px)',
        })}
      >
        <span
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '0',
            top: '0',
            display: 'block',
            height: '1px',
            width: { base: '58px', sm: '74px' },
            bg: 'accent',
          })}
        />
        <p
          className={css({
            paddingLeft: { base: '66px', sm: '84px' },
            marginTop: { base: '-30px', sm: '-40px' },
          })}
        >
          <span
            className={css({
              display: 'block',
              fontFamily: 'display',
              fontWeight: 'light',
              fontSize: { base: '52px', sm: '72px' },
              lineHeight: '1',
              letterSpacing: '-0.02em',
              color: 'text',
              whiteSpace: 'nowrap',
            })}
          >
            27.2
            <sup
              className={css({
                fontSize: '0.42em',
                verticalAlign: 'top',
                position: 'relative',
                top: '0.25em',
                marginLeft: '2px',
                letterSpacing: '0',
              })}
            >
              °F
            </sup>
          </span>
          <span
            className={css({
              display: 'block',
              fontFamily: 'display',
              fontSize: '22px',
              lineHeight: '1.2',
              color: 'accentAlt',
              marginTop: '6px',
            })}
          >
            {'\u22122.7°C'}
          </span>
        </p>
      </div>
      <HeroNav
        label="Primary"
        className={css({
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '0',
          maxWidth: { sm: '420px' },
        })}
      />
    </div>
  )
}

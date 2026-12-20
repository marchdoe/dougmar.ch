import { css } from '../../../styled-system/css'
import { ThermoLevelScale } from './ThermoLevelScale'

export function ThermoLevel() {
  return (
    <div
      className={css({
        display: { base: 'none', lg: 'block' },
        position: 'relative',
        height: '230px',
        marginTop: '150px',
      })}
    >
      <div className={css({ position: 'absolute', inset: '0' })}>
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '40px',
            right: '0',
            top: '76px',
            height: '48px',
            border: '2px solid',
            borderColor: 'borderStrong',
            borderRadius: '999px',
          })}
        />
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '96px',
            right: '22px',
            top: '95px',
            height: '10px',
            bg: 'border',
          })}
        />
        <ThermoLevelScale />
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '70px',
            top: '95px',
            height: '10px',
            width: 'calc(80px + (100% - 174px) * 0.42)',
            bg: 'accent',
          })}
        />
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '0',
            top: '40px',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: '2px solid',
            borderColor: 'borderStrong',
            bg: 'bg',
            _after: {
              content: '""',
              position: 'absolute',
              inset: '14px',
              borderRadius: '50%',
              bg: 'accent',
            },
          })}
        />
      </div>
    </div>
  )
}

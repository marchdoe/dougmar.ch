import { css, cx } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { lbl } from './styles'

export function Capabilities() {
  return (
    <div
      className={css({
        marginTop: '32px',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'fieldInk',
        paddingTop: '12px',
      })}
    >
      <h2 className={cx(lbl, css({ color: 'fieldInkMuted', marginBottom: '12px' }))}>
        Capabilities
      </h2>
      <div className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '8px', columnGap: '8px' })}>
        {capabilities.map((cap) => (
          <span
            key={cap}
            className={cx(
              lbl,
              css({
                color: 'fieldInk',
                border: '1px solid',
                borderColor: 'fieldBorder',
                paddingBlock: '6px',
                paddingInline: '10px',
              })
            )}
          >
            {cap}
          </span>
        ))}
      </div>
    </div>
  )
}

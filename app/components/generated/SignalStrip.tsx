import { css } from '../../../styled-system/css'
import { RevealSection } from './RevealSection'

const itemCls = css({ fontSize: 'sm', color: 'textMuted' })

export function SignalStrip() {
  return (
    <RevealSection>
      <div
        className={css({
          paddingBlock: '20px',
          paddingInline: { base: '5vw', lg: '6vw' },
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'border',
          display: 'flex',
          flexWrap: 'wrap',
          rowGap: '8px',
          columnGap: '26px',
          alignItems: 'baseline',
        })}
      >
        <span className={itemCls}>
          <b className={css({ color: 'text', fontWeight: 'bold' })}>Aldie, VA</b> · clear, 37°F
        </span>
        <span className={itemCls}>9h 24m of light</span>
        <span className={itemCls}>Last quarter moon</span>
        <span className={itemCls}>Hero World Challenge · scheduled</span>
      </div>
    </RevealSection>
  )
}

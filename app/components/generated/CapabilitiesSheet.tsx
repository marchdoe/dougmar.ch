import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { SheetRow } from './SheetRow'

const list = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(3, minmax(0, 1fr))',
  },
  columnGap: '32px',
})

const item = css({
  borderTop: '1px solid',
  borderTopColor: 'borderStrong',
  paddingBlock: '12px',
  fontSize: '18px',
  lineHeight: '1.4',
  fontWeight: '500',
})

export function CapabilitiesSheet() {
  return (
    <SheetRow head="Capabilities">
      <ul className={list}>
        {capabilities.map((capability) => (
          <li key={capability} className={item}>
            {capability}
          </li>
        ))}
      </ul>
    </SheetRow>
  )
}

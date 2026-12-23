import { css } from '../../../styled-system/css'
import { Label } from './Label'

const midCls = css({ display: { base: 'none', md: 'inline' } })
const hideXl = css({ visibility: { base: 'visible', xl: 'hidden' } })

export function Dateline({ mid, home = false }: { mid: string; home?: boolean }) {
  return (
    <div
      className={css({
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        paddingTop: '12px',
        paddingBottom: '10px',
        borderBottom: '1px solid',
        borderBottomColor: 'borderStrong',
      })}
    >
      <Label>Wed., December 23, 2026</Label>
      <Label className={midCls}>{mid}</Label>
      <Label red className={home ? hideXl : undefined}>
        Late Final
      </Label>
    </div>
  )
}

import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

export function MarkEar({ edition = false }: { edition?: boolean }) {
  return (
    <div
      className={css({
        border: '1px solid',
        borderColor: 'borderStrong',
        bg: 'surface',
        color: 'text',
        display: 'flex',
        flexDirection: { base: 'row', xl: 'column' },
        alignItems: { base: 'center', xl: 'flex-start' },
        justifyContent: { base: 'center', xl: 'space-between' },
        textAlign: { base: 'left', xl: 'left' },
        gap: { base: '12px', xl: '8px' },
        paddingBlock: { base: '8px', xl: '16px' },
        paddingInline: { base: '14px', xl: '18px' },
      })}
    >
      <BrandLockup variant="mark-only-md" mode="original" roleLine />
      {edition ? (
        <span
          className={css({
            display: { base: 'none', xl: 'block' },
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'bold',
            textStyle: 'xl',
            lineHeight: '0.95',
            color: 'accent',
          })}
        >
          Late
          <br />
          Final
        </span>
      ) : null}
    </div>
  )
}

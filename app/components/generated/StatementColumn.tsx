import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { plain } from './shared'

export function StatementColumn({ statement }: { statement: string }) {
  return (
    <aside
      aria-label="Statement"
      className={css({
        paddingTop: { base: '26px', xl: '24px' },
        paddingBottom: { base: '34px', xl: '30px' },
        paddingLeft: { base: '0', xl: '36px' },
        borderBottomWidth: { base: '1px', xl: '0' },
        borderBottomStyle: 'solid',
        borderBottomColor: 'borderStrong',
        gridColumn: { md: '1 / -1', xl: '9 / span 4' },
        minWidth: '0',
      })}
    >
      <Label red block className={css({ marginBottom: '4px' })}>
        Column
      </Label>
      <p
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          textStyle: 'md',
          lineHeight: '1.25',
          marginBottom: '14px',
        })}
      >
        Ashburn, Virginia
      </p>
      <p
        className={css({
          textStyle: 'lede',
          lineHeight: '1.55',
          textAlign: 'justify',
          hyphens: 'auto',
          maxWidth: { base: '60ch', md: 'none' },
          columns: { base: 1, md: 2, xl: 1 },
          columnGap: '32px',
          _firstLetter: {
            fontFamily: 'display',
            fontWeight: 'bold',
            float: 'left',
            fontSize: { base: '78px', xl: '92px' },
            lineHeight: '0.8',
            paddingTop: '6px',
            paddingRight: '8px',
            color: 'accent',
          },
        })}
      >
        {plain(statement)}
      </p>
    </aside>
  )
}

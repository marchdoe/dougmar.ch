import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { foundCount } from './answerKey'
import { PuzzleGrid } from './PuzzleGrid'

export function PuzzleCard() {
  return (
    <section
      aria-label="Word search of seven projects"
      className={css({
        order: 4,
        marginTop: { base: '18px', xl: '0' },
        bg: 'surface',
        borderStyle: 'solid',
        borderWidth: '2px',
        borderColor: 'borderStrong',
        paddingTop: { base: '8px', md: '16px', xl: '14px' },
        paddingInline: { base: '8px', md: '18px', xl: '22px' },
        paddingBottom: { base: '10px', md: '20px', xl: '22px' },
      })}
    >
      <div
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          paddingTop: '2px',
          paddingInline: '2px',
          paddingBottom: '8px',
          borderBottom: '2px solid',
          borderBottomColor: 'borderStrong',
          marginBottom: '6px',
        })}
      >
        <span
          className={css({
            display: 'flex',
            alignItems: 'center',
            gap: { base: '10px', xl: '14px' },
          })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariationSettings: "'wdth' 118",
              fontSize: { base: '18px', xl: '22px' },
              letterSpacing: '-0.01em',
              textTransform: 'uppercase',
              color: 'text',
            })}
          >
            Word search
          </span>
        </span>
        <span
          className={css({
            fontSize: { base: '12px', xl: '13px' },
            fontWeight: 'semibold',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'textFaint',
          })}
        >
          {foundCount} found
        </span>
      </div>
      <PuzzleGrid />
    </section>
  )
}

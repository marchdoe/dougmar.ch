import { css } from '../../../styled-system/css'

const label = css({
  fontFamily: 'body',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: 'wider',
  textStyle: 'sm',
  fontWeight: 'semibold',
  color: 'fieldInk',
})

export function SectionHead({
  heading,
  note,
  spaced,
}: {
  heading: string
  note: string
  spaced?: boolean
}) {
  return (
    <div
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        columnGap: '16px',
        rowGap: '4px',
        paddingBottom: { base: '8px', md: '14px' },
        borderBottomWidth: '2px',
        borderBottomStyle: 'solid',
        borderColor: 'fieldInk',
        marginBottom: { base: '6px', md: 'clamp(10px, 2vw, 18px)' },
        marginTop: spaced ? 'clamp(36px, 5vw, 64px)' : '0',
      })}
    >
      <span className={label}>{heading}</span>
      <span className={label}>{note}</span>
    </div>
  )
}

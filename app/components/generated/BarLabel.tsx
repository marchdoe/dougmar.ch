import { cva } from '../../../styled-system/css'

const label = cva({
  base: {
    position: 'absolute',
    bottom: '22px',
    fontFamily: 'display',
    fontWeight: 'bold',
    fontSize: { base: '20px', md: '26px', xl: '32px' },
    lineHeight: '1',
    letterSpacing: '-0.02em',
  },
  variants: {
    ink: {
      true: { left: { base: '18px', md: '28px', xl: '72px' } },
      false: { left: { base: '16px', md: '32px', xl: '48px' } },
    },
  },
})

const noteText = cva({
  base: {
    display: 'block',
    marginTop: '4px',
    fontFamily: 'body',
    fontWeight: 'bold',
    fontSize: '13px',
    lineHeight: '18px',
    letterSpacing: '0',
  },
  variants: {
    ink: {
      true: { color: 'fieldInkMuted' },
      false: { color: 'accentText' },
    },
  },
})

export function BarLabel({
  name,
  note,
  ink = false,
}: {
  name: string
  note: string
  ink?: boolean
}) {
  return (
    <div className={label({ ink })}>
      {name}
      <small className={noteText({ ink })}>{note}</small>
    </div>
  )
}

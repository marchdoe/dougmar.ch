import { css } from '../../../styled-system/css'
import { SheetNav, interiorSheets } from './SheetNav'
import { label } from './styles'

type Note = { label: string; text: string }

const column = css({
  gridColumn: { base: '1 / -1', md: '1 / 5', xl: '1 / 9' },
  display: 'flex',
  flexDirection: 'column',
  gap: '1px',
  bg: 'borderStrong',
  minWidth: '0px',
})

const noteCell = css({
  flexGrow: 1,
  bg: 'bg',
  color: 'text',
  paddingTop: { base: '24px', xl: '28px' },
  paddingBottom: { base: '20px', xl: '28px' },
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
})

const para = css({
  fontFamily: 'body',
  fontSize: { base: 'lede', md: 'md' },
  lineHeight: '1.55',
  maxWidth: '46ch',
})

const num = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'sm',
  color: 'textMuted',
  marginRight: '6px',
})

const navPlace = css({ gridColumn: { base: '1 / -1', md: '5 / 7', xl: '9 / 13' } })

function NoteCell({ n, note }: { n: number; note: Note }) {
  return (
    <div className={noteCell}>
      <span className={label}>{note.label}</span>
      <p className={para}>
        <span className={num}>{n}.</span>
        {note.text}
      </p>
    </div>
  )
}

export function SheetIntro({ notes }: { notes: Note[] }) {
  return (
    <>
      <div className={column}>
        {notes.map((note, i) => (
          <NoteCell key={note.label} n={i + 1} note={note} />
        ))}
      </div>
      <SheetNav sheets={interiorSheets} className={navPlace} />
    </>
  )
}

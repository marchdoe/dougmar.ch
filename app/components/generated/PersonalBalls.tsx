import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { MiniShape } from './MiniShape'

const grid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(4, minmax(0, 1fr))',
  },
  rowGap: '24px',
  columnGap: '24px',
  listStyle: 'none',
})

const item = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
})
const mini = css({ position: 'relative', width: '100%', maxWidth: '300px', aspectRatio: '300/150' })
const figure = css({
  position: 'absolute',
  inset: '0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingTop: '18px',
  fontFamily: 'display',
  fontSize: '40px',
  lineHeight: '1',
  textTransform: 'uppercase',
  color: 'fieldInk',
})
const caption = css({
  fontSize: '15px',
  lineHeight: '1.45',
  color: 'text',
  marginTop: '10px',
  maxWidth: '280px',
})

export function PersonalBalls() {
  const items: [string, string][] = [
    [String(personal.holesInOne), 'Holes in one'],
    [personal.sport, 'Sport'],
    [String(personal.teams.length), personal.teams.join(', ')],
    ['Now', personal.currentFocus],
  ]
  return (
    <ul className={grid}>
      {items.map(([fig, cap]) => (
        <li key={cap} className={item}>
          <div className={mini}>
            <MiniShape />
            <span className={figure}>{fig}</span>
          </div>
          <p className={caption}>{cap}</p>
        </li>
      ))}
    </ul>
  )
}

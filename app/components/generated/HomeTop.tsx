import { css } from '../../../styled-system/css'
import { NameBlock } from './NameBlock'
import { ScoreNote } from './ScoreNote'

export function HomeTop() {
  return (
    <div className={css({ display: 'flex', flexDirection: 'column' })}>
      <NameBlock />
      <ScoreNote />
    </div>
  )
}

import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { plain } from './shared'

export function AboutHead({ statement }: { statement: string }) {
  return (
    <section
      className={css({
        paddingTop: '6',
        paddingBottom: '6',
        borderBottom: '1px solid',
        borderBottomColor: 'borderStrong',
      })}
    >
      <Label red block className={css({ marginBottom: '3' })}>
        Features
      </Label>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textStyle: '5xl',
          lineHeight: '0.9',
          letterSpacing: 'tight',
        })}
      >
        About
      </h1>
      <p
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontSize: 'lg',
          lineHeight: '1.35',
          maxWidth: '48ch',
          marginTop: '5',
          color: 'text',
        })}
      >
        {plain(statement)}
      </p>
    </section>
  )
}

import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'

export function CapabilitiesBlock() {
  const detail = [education.degree, education.concentration, education.years]
    .filter((part) => part !== '')
    .join(', ')
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '7' })}>
      <div>
        <h2
          className={css({
            textStyle: 'md',
            letterSpacing: '0.04em',
            color: 'textFaint',
            marginBottom: '5',
          })}
        >
          Capabilities
        </h2>
        <ul
          className={css({
            listStyle: 'none',
            margin: '0',
            padding: '0',
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: '3',
            rowGap: '3',
          })}
        >
          {capabilities.map((capability) => (
            <li
              key={capability}
              className={css({
                textStyle: 'base',
                color: 'text',
                paddingInline: '3',
                paddingBlock: '1',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'borderStrong',
              })}
            >
              {capability}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2
          className={css({
            textStyle: 'md',
            letterSpacing: '0.04em',
            color: 'textFaint',
            marginBottom: '4',
          })}
        >
          Education
        </h2>
        <p className={css({ textStyle: 'base', color: 'text' })}>{education.school}</p>
        <p className={css({ textStyle: 'base', color: 'textMuted', maxWidth: '50ch' })}>{detail}</p>
      </div>
    </div>
  )
}

import { css } from '../../../styled-system/css'

const nameH1 = css({
  margin: '0',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: { base: '72px', sm: '96px', xl: '120px' },
  lineHeight: '0.86',
  letterSpacing: '-0.015em',
  textTransform: 'uppercase',
  textAlign: 'left',
  color: 'fieldInk',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const word = css({ display: 'block' })

const projectH1 = css({
  margin: '0',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: { base: '34px', sm: '56px', md: '72px', lg: '96px' },
  lineHeight: '0.9',
  letterSpacing: '-0.015em',
  textTransform: 'uppercase',
  textAlign: 'left',
  color: 'fieldInk',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

export function NameHeading({ name }: { name: string }) {
  return (
    <h1 className={nameH1}>
      {name.split(' ').map((w) => (
        <span key={w} className={word}>
          {w}{' '}
        </span>
      ))}
    </h1>
  )
}

export function ProjectHeading({ title }: { title: string }) {
  return <h1 className={projectH1}>{title}</h1>
}

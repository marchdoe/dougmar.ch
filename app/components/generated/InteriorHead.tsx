import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { Caption } from './Caption'

type Props = {
  title: string
  strip: string
  chapter?: string
  statement?: string
  children?: ReactNode
}

export function InteriorHead({ title, strip, chapter, statement, children }: Props) {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
        paddingTop: { base: '28px', md: '48px' },
        paddingBottom: { base: '32px', md: '48px' },
      })}
    >
      {chapter ? (
        <div
          className={css({
            display: 'inline-block',
            bg: 'accent',
            color: 'accentText',
            fontWeight: 'bold',
            fontSize: '2xs',
            letterSpacing: 'wider',
            textTransform: 'uppercase',
            paddingBlock: '4px',
            paddingInline: '10px',
            marginBottom: '14px',
          })}
        >
          Chapter {chapter}
        </div>
      ) : null}
      <div>
        <h1
          className={css({
            display: 'inline-block',
            maxWidth: '100%',
            bg: 'field',
            color: 'fieldInk',
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            textAlign: 'left',
            fontSize: { base: '2xl', md: '4xl' },
            lineHeight: '0.95',
            letterSpacing: '-0.01em',
            borderLeft: '10px solid',
            borderLeftColor: 'accent',
            paddingTop: { base: '10px', md: '16px' },
            paddingBottom: { base: '8px', md: '12px' },
            paddingInline: { base: '10px', md: '22px' },
            animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {title}
        </h1>
      </div>
      <div
        className={css({
          display: 'inline-block',
          bg: 'surface',
          color: 'text',
          marginLeft: '10px',
          fontSize: { base: '13px', md: '15px' },
          fontWeight: 'bold',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          paddingBlock: '9px',
          paddingInline: '14px',
          lineHeight: '1.3',
        })}
      >
        {strip}
      </div>
      {statement ? (
        <Caption text={statement} className={css({ marginTop: { base: '22px', md: '40px' } })} />
      ) : null}
      {children}
    </section>
  )
}

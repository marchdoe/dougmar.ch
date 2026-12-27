import { css } from '../../../styled-system/css'

export function SectionHead({ children }: { children: string }) {
  return (
    <h2
      className={css({
        fontSize: { base: '34px', sm: '42px', xl: '48px' },
        lineHeight: '1',
        fontFamily: 'display',
        fontWeight: 'bold',
        marginTop: { base: '7', lg: '8' },
        marginBottom: '4',
      })}
    >
      {children}
    </h2>
  )
}

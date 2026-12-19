import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function DiscA({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        '--lw': { base: '340px', md: '548px', xl: '648px' },
        '--h': { base: '72px', md: '120px', xl: '160px' },
        '--mid': { base: '26px', md: '36px', xl: '44px' },
        '--hole': { base: '16px', md: '22px', xl: '28px' },
        '--midgap': { base: '10px', xl: '18px' },
        '--score': { base: '24px', md: '40px', xl: '48px' },
        '--scoremt': { base: '6px', md: '10px', xl: '12px' },
        position: { base: 'relative', xl: 'absolute' },
        inset: { xl: '0' },
        height: { base: '456px', md: '660px', xl: 'auto' },
        overflow: { base: 'hidden', xl: 'visible' },
        _before: {
          content: '""',
          position: 'absolute',
          borderRadius: 'full',
          bg: 'field',
          width: { base: '448px', md: '760px', xl: '1000px' },
          height: { base: '448px', md: '760px', xl: '1000px' },
          left: { base: '50%', xl: '440px' },
          top: { base: '50%', xl: '-50px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        },
        _after: {
          content: '""',
          position: 'absolute',
          borderRadius: 'full',
          border: '2px solid',
          borderColor: 'fieldBorder',
          width: { base: '368px', md: '580px', xl: '680px' },
          height: { base: '368px', md: '580px', xl: '680px' },
          left: { base: '50%', xl: '600px' },
          top: { base: '50%', xl: '110px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        },
      })}
    >
      <div
        className={css({
          position: 'absolute',
          zIndex: '1',
          left: { base: '50%', xl: '616px' },
          top: { base: '50%', xl: '126px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        })}
      >
        {children}
      </div>
    </div>
  )
}

export function DiscB({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        '--lw': { base: '340px', md: '500px', xl: '584px' },
        '--mid': { base: '26px', md: '36px', xl: '44px' },
        '--hole': { base: '16px', md: '22px', xl: '28px' },
        '--midgap': { base: '10px', xl: '18px' },
        '--score': { base: '40px', md: '56px', xl: '80px' },
        '--scoremt': '4px',
        '--who': { base: '34px', md: '56px', xl: '80px' },
        position: { base: 'relative', xl: 'absolute' },
        inset: { xl: '0' },
        height: { base: '456px', md: '640px', xl: 'auto' },
        overflow: { base: 'hidden', xl: 'visible' },
        _before: {
          content: '""',
          position: 'absolute',
          borderRadius: 'full',
          bg: 'field',
          width: { base: '448px', md: '700px', xl: '920px' },
          height: { base: '448px', md: '700px', xl: '920px' },
          left: { base: '50%', xl: '-130px' },
          top: { base: '50%', xl: '30px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        },
        _after: {
          content: '""',
          position: 'absolute',
          borderRadius: 'full',
          border: '2px solid',
          borderColor: 'fieldBorder',
          width: { base: '368px', md: '532px', xl: '624px' },
          height: { base: '368px', md: '532px', xl: '624px' },
          left: { base: '50%', xl: '18px' },
          top: { base: '50%', xl: '178px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        },
      })}
    >
      <div
        className={css({
          position: 'absolute',
          zIndex: '1',
          left: { base: '50%', xl: '38px' },
          top: { base: '50%', xl: '198px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        })}
      >
        {children}
      </div>
    </div>
  )
}

export function DiscInterior({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        '--lw': { base: '340px', md: '500px', xl: '560px' },
        '--h': { base: '72px', md: '104px', xl: '120px' },
        '--t': { base: '44px', md: '64px', xl: '72px' },
        '--mid': { base: '26px', md: '36px', xl: '40px' },
        '--hole': { base: '16px', md: '22px', xl: '26px' },
        '--midgap': { base: '10px', xl: '16px' },
        '--score': { base: '24px', md: '36px', xl: '40px' },
        '--scoremt': { base: '6px', md: '8px', xl: '10px' },
        position: { base: 'relative', xl: 'absolute' },
        inset: { xl: '0' },
        height: { base: '456px', md: '640px', xl: 'auto' },
        overflow: { base: 'hidden', xl: 'visible' },
        _before: {
          content: '""',
          position: 'absolute',
          borderRadius: 'full',
          bg: 'field',
          width: { base: '448px', md: '700px', xl: '880px' },
          height: { base: '448px', md: '700px', xl: '880px' },
          left: { base: '50%', xl: 'auto' },
          right: { xl: '-120px' },
          top: { base: '50%', xl: '10px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        },
        _after: {
          content: '""',
          position: 'absolute',
          borderRadius: 'full',
          border: '2px solid',
          borderColor: 'fieldBorder',
          width: { base: '368px', md: '532px', xl: '600px' },
          height: { base: '368px', md: '532px', xl: '600px' },
          left: { base: '50%', xl: 'auto' },
          right: { xl: '20px' },
          top: { base: '50%', xl: '150px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        },
      })}
    >
      <div
        className={css({
          position: 'absolute',
          zIndex: '1',
          left: { base: '50%', xl: 'auto' },
          right: { xl: '40px' },
          top: { base: '50%', xl: '170px' },
          transform: { base: 'translate(-50%, -50%)', xl: 'none' },
        })}
      >
        {children}
      </div>
    </div>
  )
}

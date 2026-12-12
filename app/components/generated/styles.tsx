import { css } from '../../../styled-system/css'

export const cell = css({
  position: 'relative',
  minWidth: '0px',
  bg: 'bg',
  color: 'text',
  paddingTop: { base: '12px', xl: '16px' },
  paddingBottom: { base: '14px', xl: '16px' },
  paddingInline: { base: '14px', xl: '20px' },
})

export const fieldCell = css({
  position: 'relative',
  minWidth: '0px',
  bg: 'field',
  color: 'fieldInk',
  paddingTop: { base: '12px', xl: '16px' },
  paddingBottom: { base: '14px', xl: '16px' },
  paddingInline: { base: '14px', xl: '20px' },
})

export const stacked = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

export const label = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: '2xs',
  lineHeight: '1.2',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  marginBottom: '6px',
})

export const labelOnField = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: '2xs',
  lineHeight: '1.2',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  marginBottom: '6px',
})

export const value = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  lineHeight: '1.1',
})

export const markLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '52px',
  minWidth: '52px',
  marginTop: '4px',
})

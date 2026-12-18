import type { ReactNode } from 'react'
import { Stub } from './Stub'
import { ticketBody, ticketGrid } from './styles'

export function InteriorTicket({ body, stub }: { body: ReactNode; stub: ReactNode }) {
  return (
    <article className={ticketGrid}>
      <div className={ticketBody}>{body}</div>
      <Stub>{stub}</Stub>
    </article>
  )
}

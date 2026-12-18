export function splitLead(text: string): { lead: string; rest: string } {
  const cut = text.indexOf('. ')
  if (cut < 0) return { lead: text, rest: '' }
  return { lead: text.slice(0, cut + 1), rest: text.slice(cut + 2) }
}

export function textField(source: object, key: string): string {
  const value: unknown = Reflect.get(source, key)
  return typeof value === 'string' ? value : ''
}

// Reads an optional string field from a project without assuming its type carries it.
export function textField(project: object, key: string): string {
  const record = project as Record<string, unknown>
  const value = record[key]
  return typeof value === 'string' ? value : ''
}

export function formatNumber(value: number): string {
  return value.toLocaleString('id-ID', { maximumFractionDigits: 2 })
}

export function parseNumber(input: string): number {
  const normalized = input.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')
  const firstDot = normalized.indexOf('.')
  const cleaned = firstDot === -1
    ? normalized
    : normalized.slice(0, firstDot + 1) + normalized.slice(firstDot + 1).replace(/\./g, '')
  const result = Number(cleaned)
  return Number.isFinite(result) ? result : 0
}

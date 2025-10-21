export function shortAddress(addr?: string|null): string {
  return (addr || '').split(/[\s,、]/)[0] || ''
}

export function asBudgetLabel(b?: string|null): string {
  return b || '-'
}


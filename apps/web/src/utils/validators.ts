export function urlValidator(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

export function tagsValidator(tags: string[]): string[] {
  const trimmed = tags.map(t => t.slice(0, 20)).filter(Boolean)
  return trimmed.slice(0, 8)
}

export function sizeWithin(file: File, maxMB = 5): boolean {
  return file.size <= maxMB * 1024 * 1024
}


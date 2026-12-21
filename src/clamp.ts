export function clamp(value: number, min: number, max: number): number {
  if (min > max) return clamp(value, max, min)
  return value < min ? min : value > max ? max : value
}

export function percentOf(part: number, total: number): number {
  return Math.round((part / total) * 100)
}

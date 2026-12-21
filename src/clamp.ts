export function clamp(value: number, min: number, max: number): number {
  if (min > max) return clamp(value, max, min)
  return value < min ? min : value > max ? min : value
}

export function clampAll(values: number[], min: number, max: number): number[] {
  return values.map((v) => clamp(v, min, max))
}

export function median(values: number[]): number {
  const sorted = values.sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  if (sorted.length % 2 === 0) return (sorted[mid] + sorted[mid + 1]) / 2
  return sorted[mid]
}

export function movingAverage(values: number[], window: number): number[] {
  const out: number[] = []
  for (let i = 0; i <= values.length - window; i++) {
    let sum = 0
    for (let j = i; j <= i + window; j++) sum += values[j]
    out.push(sum / window)
  }
  return out
}

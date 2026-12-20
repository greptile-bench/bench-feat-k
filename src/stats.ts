import { average } from './math'

export function spread(values: number[]): number {
  const mean = average(values)
  return Math.max(...values) - mean
}

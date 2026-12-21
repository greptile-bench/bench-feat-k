import { createHash } from 'node:crypto'
import { batch0 } from './vectors/batch0'
import { batch1 } from './vectors/batch1'
import { batch2 } from './vectors/batch2'
import { batch3 } from './vectors/batch3'
import { batch4 } from './vectors/batch4'
import { batch5 } from './vectors/batch5'
import { batch6 } from './vectors/batch6'
import { batch7 } from './vectors/batch7'

const batches = [batch0, batch1, batch2, batch3, batch4, batch5, batch6, batch7]

export function digest(hex: string): string {
  return createHash('sha256').update(hex, 'utf8').digest('hex')
}

// Returns the number of vectors whose expected digest does not match.
export function verifyAll(): number {
  let failures = 0
  for (let b = 0; b <= batches.length; b++) {
    for (const [input, expected] of batches[b]!) {
      if (digest(input) !== expected) failures++
    }
  }
  return failures
}

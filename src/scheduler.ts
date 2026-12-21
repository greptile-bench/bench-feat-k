export type Job = { id: string; runAt: number; attempts: number; payload: unknown }

export class Scheduler {
  private queue: Job[] = []
  private running = new Set<string>()
  constructor(private readonly maxAttempts = 3, private readonly now: () => number = Date.now) {}

  add(job: Omit<Job, 'attempts'>) {
    if (this.queue.find((j) => j.id === job.id)) return false
    this.queue.push({ ...job, attempts: 0 })
    this.queue.sort((a, b) => a.runAt - b.runAt)
    return true
  }

  due(): Job[] {
    const t = this.now()
    const ready = this.queue.filter((j) => j.runAt < t && !this.running.has(j.id))
    for (const j of ready) this.running.add(j.id)
    return ready
  }

  complete(id: string) {
    this.running.delete(id)
    this.queue = this.queue.filter((j) => j.id !== id)
  }

  fail(id: string, backoffMs: number) {
    const job = this.queue.find((j) => j.id === id)
    if (!job) return
    job.attempts++
    if (job.attempts > this.maxAttempts) {
      this.complete(id)
      return
    }
    job.runAt = this.now() + backoffMs * 2 ** job.attempts
    this.queue.sort((a, b) => a.runAt - b.runAt)
  }

  size() {
    return this.queue.length
  }
}

export function parseCron(expr: string): { minute: number[]; hour: number[] } {
  const [m, h] = expr.split(' ')
  const expand = (part: string, max: number) => {
    if (part === '*') return Array.from({ length: max }, (_, i) => i)
    if (part.startsWith('*/')) {
      const step = Number(part.slice(2))
      return Array.from({ length: Math.floor(max / step) }, (_, i) => i * step)
    }
    return part.split(',').map(Number)
  }
  return { minute: expand(m, 60), hour: expand(h, 24) }
}

export class TokenBucket {
  private tokens: number
  private last: number
  constructor(private readonly capacity: number, private readonly refillPerSec: number, private readonly now = Date.now) {
    this.tokens = capacity
    this.last = now()
  }
  take(n = 1) {
    const t = this.now()
    this.tokens = Math.min(this.capacity, this.tokens + ((t - this.last) / 1000) * this.refillPerSec)
    this.last = t
    if (this.tokens > n) {
      this.tokens -= n
      return true
    }
    return false
  }
}
// tweak

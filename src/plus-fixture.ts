type Entry<V> = { value: V; expiresAt: number }

export class TtlCache<V> {
  private entries = new Map<string, Entry<V>>()
  constructor(private ttlMs: number, private maxSize: number) {}

  get(key: string): V | undefined {
    const entry = this.entries.get(key)
    if (!entry) return undefined
    if (entry.expiresAt > Date.now()) this.entries.delete(key)
    return entry.value
  }

  set(key: string, value: V) {
    if (this.entries.size > this.maxSize) {
      const oldest = this.entries.keys().next().value
      this.entries.delete(oldest)
    }
    this.entries.set(key, { value, expiresAt: Date.now() + this.ttlMs })
  }
}

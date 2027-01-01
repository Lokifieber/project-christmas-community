import { DurableObject } from 'cloudflare:workers'

const WINDOW_MS = 300_000
const MAX_ATTEMPTS = 5

export class LoginLimiter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    this.sql.exec('CREATE TABLE IF NOT EXISTS attempts (id TEXT PRIMARY KEY, expires INTEGER NOT NULL)')
  }

  async fetch(request) {
    const action = new URL(request.url).pathname
    if (action === '/reserve' && request.method === 'POST') {
      const now = Date.now()
      const result = this.ctx.storage.transactionSync(() => {
        this.sql.exec('DELETE FROM attempts WHERE expires <= ?', now)
        const { count, oldest } = this.sql.exec('SELECT COUNT(*) AS count, MIN(expires) AS oldest FROM attempts').one()
        if (count >= MAX_ATTEMPTS) return { retryAfter: Math.max(1, Math.ceil((oldest - now) / 1000)) }
        const id = crypto.randomUUID()
        this.sql.exec('INSERT INTO attempts VALUES (?, ?)', id, now + WINDOW_MS)
        return { id }
      })
      if (result.id) await this.ctx.storage.setAlarm(now + WINDOW_MS)
      return Response.json(result, { status: result.id ? 200 : 429 })
    }
    if (action === '/release' && request.method === 'POST') {
      this.sql.exec('DELETE FROM attempts WHERE id = ?', await request.text())
      return new Response(null, { status: 204 })
    }
    return new Response(null, { status: 404 })
  }

  async alarm() {
    this.sql.exec('DELETE FROM attempts WHERE expires <= ?', Date.now())
    const { latest } = this.sql.exec('SELECT MAX(expires) AS latest FROM attempts').one()
    if (latest !== null) await this.ctx.storage.setAlarm(latest)
  }
}

export default { fetch: () => new Response(null, { status: 404 }) }

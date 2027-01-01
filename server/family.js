import { mediaRequest, privateMedia } from './settings.js'

const lifetime = 86400
const text = new TextEncoder()
export function isPrivateAssetPath(path) {
  for (let layer = 0; layer < 4; layer++) {
    const decoded = path.replace(/%([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    if (decoded === path) break
    path = decoded
  }
  return /_community-private|(?:gift|family)-(?:photo\.png|music\.mp3)|%[0-9a-f]{2}/i.test(path)
}

const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers })
const error = (code, status) => json({ error: code }, status)
const cookie = (value, age) => '__Secure-christmas-family=' + value
  + '; Path=/familie; Secure; HttpOnly; SameSite=Strict; Max-Age=' + age
const stamp = () => Math.floor(Date.now() / 1000)
const sign = (key, value) => crypto.subtle.sign('HMAC', key, text.encode(value))
const verify = (key, bytes, value) => crypto.subtle.verify('HMAC', key, bytes, text.encode(value))
const encode = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
const loopback = url => ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)

async function configuredKey(env, url) {
  const { FAMILY_PASSWORD: password, FAMILY_SESSION_SECRET: secret } = env
  if (typeof password !== 'string' || password === env.AUTH_PASSWORD || password === secret) return null
  if (password.trim().length < 14 || password.length > 256
    || !password.isWellFormed() || new Set(password.trim()).size < 5
    || /^\d+$|^(.{1,4})\1+$/i.test(password.trim())
    || /^(?:LOCAL_TEST_PASSWORD_|change[-_ ]?me|replace[-_ ]?with)/i.test(password)
    || (!loopback(url) && /^test-only-/i.test(password))) return null
  if (typeof secret !== 'string' || !/^(?:[a-f0-9]{2}){32,64}$/i.test(secret)
    || new Set(secret.toLowerCase()).size < 8 || /^(.{1,32})\1+$/i.test(secret)
    || secret.toLowerCase() === env.SESSION_SECRET?.toLowerCase()) return null
  return crypto.subtle.importKey('raw', text.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

async function signedIn(request, key) {
  if (!key) return false
  const matches = [...(request.headers.get('Cookie') ?? '').matchAll(/(?:^|;\s*)__Secure-christmas-family=([^;]*)/g)]
  if (matches.length !== 1) return false
  const parts = /^(\d{10})\.([0-9a-f-]{36})\.([A-Za-z0-9_-]{43})$/.exec(matches[0][1])
  if (!parts) return false
  const [, expiry, nonce, signature] = parts
  const now = stamp()
  if (+expiry <= now || +expiry > now + lifetime) return false
  const bytes = Uint8Array.from(atob(signature.replaceAll('-', '+').replaceAll('_', '/')), char => char.charCodeAt(0))
  return encode(bytes) === signature && verify(key, bytes, 'family/session:' + expiry + '.' + nonce)
}

async function passwordFrom(request) {
  if (!request.body || request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return null
  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let body = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 2048) {
        await reader.cancel()
        return null
      }
      body += decoder.decode(value, { stream: true })
    }
    const password = JSON.parse(body + decoder.decode())?.password
    return typeof password === 'string' && password.length <= 256 && password.isWellFormed() ? password : null
  } catch {
    return null
  }
}

async function login(request, env, url, key) {
  const ip = request.headers.get('CF-Connecting-IP') || (loopback(url) ? 'local-test' : null)
  if (!key || !ip || !env.AUTH_LIMITER) return error('UNAVAILABLE', 503)
  const password = await passwordFrom(request)
  const name = encode(await sign(key, 'family/rate:' + ip))
  const limiter = env.AUTH_LIMITER.get(env.AUTH_LIMITER.idFromName(name))
  const reservation = await limiter.fetch('https://limiter/reserve', { method: 'POST' })
  if (reservation.status === 429) {
    const { retryAfter } = await reservation.json()
    return json({ error: 'LIMIT' }, 429, { 'Retry-After': String(retryAfter) })
  }
  if (!reservation.ok) return error('UNAVAILABLE', 503)
  const { id } = await reservation.json()
  if (!id) return error('UNAVAILABLE', 503)
  const expected = await sign(key, 'family/password:' + env.FAMILY_PASSWORD)
  if (!await verify(key, expected, 'family/password:' + (password ?? '')) || !password) return error('INVALID', 401)
  const released = await limiter.fetch('https://limiter/release', { method: 'POST', body: id })
  if (!released.ok) return error('UNAVAILABLE', 503)
  const token = (stamp() + lifetime) + '.' + crypto.randomUUID()
  const signature = encode(await sign(key, 'family/session:' + token))
  return json({ authenticated: true }, 200, { 'Set-Cookie': cookie(token + '.' + signature, lifetime) })
}

export async function streamMedia(request, assets, item) {
  const response = await assets.fetch(mediaRequest(request.url, item, request.method))
  if (!response.ok || response.headers.get('Content-Type')?.split(';')[0] !== item.type) {
    await response.body?.cancel()
    return error('NOT_FOUND', 404)
  }
  const headers = new Headers({ 'Content-Type': item.type, 'Accept-Ranges': 'bytes' })
  const sizeHeader = response.headers.get('Content-Length')
  if (sizeHeader !== null) headers.set('Content-Length', sizeHeader)
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '')
  if (request.method === 'HEAD' || !range || (!range[1] && !range[2]) || request.headers.has('If-Range')) {
    return new Response(response.body, { headers })
  }

  const bytes = await response.arrayBuffer()
  const size = bytes.byteLength
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]))
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } })
  }
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
  headers.set('Content-Length', String(end - start + 1))
  return new Response(bytes.slice(start, end + 1), { status: 206, headers })
}

export async function handleFamily(request, env, url, {family, demo}) {
  const path = url.pathname
  if (!family.enabled) return error('NOT_FOUND', 404)
  if (path === '/familie') return new Response(null, { status: 308, headers: { Location: '/familie/' } })
  if (path === '/familie/' && ['GET', 'HEAD'].includes(request.method)) return env.ASSETS.fetch(request)
  const key = demo ? null : await configuredKey(env, url)
  if (path === '/familie/api/login' || path === '/familie/api/logout') {
    if (demo) return error('NOT_FOUND', 404)
    if (request.method !== 'POST') return json({ error: 'METHOD' }, 405, { Allow: 'POST' })
    if (request.headers.get('Origin') !== url.origin) return error('ORIGIN', 403)
    return path.endsWith('/login') ? login(request, env, url, key)
      : json({ authenticated: false }, 200, { 'Set-Cookie': cookie('', 0) })
  }

  const music = !demo && family.music
  const photo = !demo && family.image
  if (path === '/familie/api/session') {
    if (request.method !== 'GET') return json({ error: 'METHOD' }, 405, { Allow: 'GET' })
    if (!demo && !await signedIn(request, key)) return json({ authenticated: false }, 401)
    const head = new Request(request.url, { method: 'HEAD' })
    const [availableMusic, availablePhoto] = await Promise.all([
      music && streamMedia(head, env.ASSETS, privateMedia.familyMusic),
      photo && streamMedia(head, env.ASSETS, privateMedia.familyPhoto),
    ])
    const {recipient, greeting, heading, signature, postmark} = family
    return json({ authenticated: true, recipient, greeting, heading, signature, postmark,
      rap: Boolean(availableMusic?.ok), photo: Boolean(availablePhoto?.ok), demo })
  }

  if (demo) return error('NOT_FOUND', 404)
  if (!await signedIn(request, key)) return error('UNAUTHORIZED', 401)
  const item = path === '/familie/api/media/music' && music ? privateMedia.familyMusic
    : path === '/familie/api/media/photo' && photo ? privateMedia.familyPhoto : null
  if (!item) return error('NOT_FOUND', 404)
  if (!['GET', 'HEAD'].includes(request.method)) return json({ error: 'METHOD' }, 405, { Allow: 'GET, HEAD' })
  return streamMedia(request, env.ASSETS, item)
}

import { christmasTime, countdownCopy } from '../server/christmas.js'
import { settings, privateMedia } from '../server/settings.js'
import { handleFamily, isPrivateAssetPath, streamMedia } from '../server/family.js'

const TTL = 86400
const COOKIE = '__Host-christmas'
const encode = value => new TextEncoder().encode(value)
const security = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Cloudflare-CDN-Cache-Control': 'no-store',
  'Vary': 'Cookie',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
}

function hardened(response) {
  const result = new Response(response.body, response)
  result.headers.delete('Access-Control-Allow-Origin')
  for (const [name, value] of Object.entries(security)) result.headers.set(name, value)
  return result
}

const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers })
const error = (code, status) => json({ error: code }, status)
const cookie = (value, seconds) => COOKIE + '=' + value + '; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=' + seconds
const base64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
const sign = (key, text) => crypto.subtle.sign('HMAC', key, encode(text))
const verify = (key, bytes, text) => crypto.subtle.verify('HMAC', key, bytes, encode(text))
const now = () => Math.floor(Date.now() / 1000)

const isLoopback = url => ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)

async function configuredSigningKey({ AUTH_PASSWORD: password, SESSION_SECRET: secret }, url) {
  if (typeof password !== 'string' || password.trim().length < 14 || password.length > 256
    || !password.isWellFormed() || new Set(password.trim()).size < 5
    || /^\d+$/.test(password.trim()) || /^(.{1,4})\1+$/i.test(password.trim())
    || /^(?:LOCAL_TEST_PASSWORD_|change[-_ ]?me|replace[-_ ]?with)/i.test(password)
    || (!isLoopback(url) && /^test-only-/i.test(password))) return null
  if (typeof secret !== 'string' || !/^(?:[a-f0-9]{2}){32,64}$/i.test(secret)
    || new Set(secret.toLowerCase()).size < 8 || /^(.{1,32})\1+$/i.test(secret)
    || secret === password) return null
  return crypto.subtle.importKey('raw', encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

async function hasSession(request, key) {
  if (!key) return false
  const token = request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-christmas=([^;]*)/)?.[1]
  const parts = /^(\d{10})\.([0-9a-f-]{36})\.([A-Za-z0-9_-]{43})$/.exec(token ?? '')
  if (!parts) return false
  const [, expiry, nonce, signature] = parts
  if (+expiry <= now() || +expiry > now() + TTL) return false
  const bytes = Uint8Array.from(atob(signature.replaceAll('-', '+').replaceAll('_', '/')), character => character.charCodeAt(0))
  if (base64(bytes) !== signature) return false
  return verify(key, bytes, 'session:' + expiry + '.' + nonce)
}

async function readPassword(request) {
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
    return typeof password === 'string' && password.length > 0 && password.length <= 256 && password.isWellFormed() ? password : null
  } catch {
    return null
  }
}

async function authenticate(request, env, url, key) {
  if (url.pathname === '/api/auth/session') {
    if (request.method !== 'GET') return json({ error: 'METHOD' }, 405, { Allow: 'GET' })
    const authenticated = await hasSession(request, key)
    return json({ authenticated }, authenticated ? 200 : 401)
  }
  if (!['/api/auth/logout', '/api/auth/login'].includes(url.pathname)) return error('NOT_FOUND', 404)
  if (request.method !== 'POST') return json({ error: 'METHOD' }, 405, { Allow: 'POST' })
  if (request.headers.get('Origin') !== url.origin) return error('ORIGIN', 403)
  if (url.pathname === '/api/auth/logout') return json({ authenticated: false }, 200, { 'Set-Cookie': cookie('', 0) })
  if (!key || !env.AUTH_LIMITER) return error('UNAVAILABLE', 503)

  const password = await readPassword(request)
  const ip = request.headers.get('CF-Connecting-IP')
    || (isLoopback(url) ? 'local-test' : null)
  if (!ip) return error('UNAVAILABLE', 503)
  const limiter = env.AUTH_LIMITER.get(env.AUTH_LIMITER.idFromName(base64(await sign(key, 'rate:' + ip))))
  const reservation = await limiter.fetch('https://limiter/reserve', { method: 'POST' })
  if (reservation.status === 429) {
    const { retryAfter } = await reservation.json()
    return json({ error: 'LIMIT' }, 429, { 'Retry-After': String(retryAfter) })
  }
  if (!reservation.ok) return error('UNAVAILABLE', 503)
  const { id } = await reservation.json()
  if (!id) return error('UNAVAILABLE', 503)
  const expected = await sign(key, 'password:' + env.AUTH_PASSWORD)
  const valid = await verify(key, expected, 'password:' + (password ?? ''))
  if (!valid || password === null) return error('INVALID', 401)
  const released = await limiter.fetch('https://limiter/release', { method: 'POST', body: id })
  if (!released.ok) return error('UNAVAILABLE', 503)
  const token = (now() + TTL) + '.' + crypto.randomUUID()
  const signature = base64(await sign(key, 'session:' + token))
  return json({ authenticated: true }, 200, { 'Set-Cookie': cookie(token + '.' + signature, TTL) })
}

const getOrHead = request => request.method === 'GET' || request.method === 'HEAD'

export async function onRequest({ request, env }) {
  try {
    const url = new URL(request.url)
    const path = url.pathname
    if (isPrivateAssetPath(path) || path === '/__access-manifest.json' || path.startsWith('/.vite/')) {
      return hardened(error('NOT_FOUND', 404))
    }
    const config = settings(env)
    const privateRuntime = isLoopback(url) || (env.COMMUNITY_PRIVATE === 'enabled' &&
      env.CF_PAGES_BRANCH === (env.COMMUNITY_PRODUCTION_BRANCH || 'main'))
    if (!config.demo && !privateRuntime) return hardened(error('NOT_FOUND', 404))
    if (path === '/familie' || path.startsWith('/familie/')) {
      return hardened(await handleFamily(request, env, url, config))
    }
    if (!config.gift.enabled && (path === '/' || path.startsWith('/api/'))) return hardened(error('NOT_FOUND', 404))
    if (path === '/' && getOrHead(request)) return hardened(await env.ASSETS.fetch(request))
    const time = christmasTime(Date.now(), config.gift.release)
    const key = config.demo ? null : await configuredSigningKey(env, url)
    const authenticated = config.demo || await hasSession(request, key)
    if (path === '/api/christmas/status' && request.method === 'GET') {
      return hardened(json({ ...time, authenticated, demo: config.demo, released: authenticated && time.released,
        ...(authenticated && { copy: countdownCopy(config.gift) }) }, authenticated ? 200 : 401))
    }
    if (path.startsWith('/api/auth/')) {
      if (config.demo) return hardened(path === '/api/auth/session' && request.method === 'GET'
        ? json({ authenticated: true }) : error('NOT_FOUND', 404))
      return hardened(await authenticate(request, env, url, key))
    }
    if (path.startsWith('/api/gift/')) {
      if (!authenticated) return hardened(error('UNAUTHORIZED', 401))
      if (!time.released) return hardened(error('CHRISTMAS_LOCKED', 403))
      if (path === '/api/gift/story' && request.method === 'GET') {
        const head = new Request(request.url, { method: 'HEAD' })
        const [image, music] = await Promise.all([
          !config.demo && config.gift.image && streamMedia(head, env.ASSETS, privateMedia.giftPhoto),
          !config.demo && config.gift.music && streamMedia(head, env.ASSETS, privateMedia.giftMusic),
        ])
        return hardened(json({ ...config.gift, image: Boolean(image?.ok), music: Boolean(music?.ok),
          download: !config.demo && config.gift.download && Boolean(env.GIFT_FILES), demo: config.demo }))
      }
      if (config.demo) return hardened(error('NOT_FOUND', 404))
      if (path === '/api/gift/media/photo' && config.gift.image && getOrHead(request)) {
        return hardened(await streamMedia(request, env.ASSETS, privateMedia.giftPhoto))
      }
      if (path === '/api/gift/media/music' && config.gift.music && getOrHead(request)) {
        return hardened(await streamMedia(request, env.ASSETS, privateMedia.giftMusic))
      }
      if (path === '/api/gift/download' && request.method === 'GET' && config.gift.download && env.GIFT_FILES) {
        const object = await env.GIFT_FILES.get('gift.bin')
        if (object?.body) return hardened(new Response(object.body, { headers: {
          'Content-Type': 'application/octet-stream', 'Content-Disposition': 'attachment; filename="christmas-gift.bin"',
        } }))
      }
      return hardened(error('NOT_FOUND', 404))
    }
    if (!getOrHead(request)) return hardened(error('METHOD', 405))
    const manifest = await env.ASSETS.fetch(new URL('/__access-manifest.json', url))
    if (!manifest.ok) return hardened(error('UNAVAILABLE', 503))
    const { publicFiles, storyFiles } = await manifest.json()
    if (!publicFiles.includes(path)) {
      if (!config.gift.enabled || !storyFiles.includes(path)) return hardened(error('NOT_FOUND', 404))
      if (!authenticated) return hardened(error('UNAUTHORIZED', 401))
      if (!time.released) return hardened(error('CHRISTMAS_LOCKED', 403))
    }
    return hardened(await env.ASSETS.fetch(request))
  } catch {
    return hardened(error('UNAVAILABLE', 503))
  }
}

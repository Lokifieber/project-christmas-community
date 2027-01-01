import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import test from 'node:test'
import { onRequest } from '../functions/[[path]].js'

const origin = 'http://localhost'
function environment(config = {}) {
  const attempts = new Map()
  return {
    AUTH_PASSWORD: 'test-only-magic-fixture',
    FAMILY_PASSWORD: 'test-only-family-fixture',
    SESSION_SECRET: randomBytes(48).toString('hex'),
    FAMILY_SESSION_SECRET: randomBytes(48).toString('hex'),
    CHRISTMAS_CONFIG: JSON.stringify(config),
    ASSETS: { fetch: async input => {
      const path = new URL(input.url ?? input).pathname
      if (path === '/__access-manifest.json') return Response.json({ publicFiles: [], storyFiles: ['/assets/story.js'] })
      if (path === '/' || path === '/familie/' || path === '/assets/story.js') return new Response('entry')
      if (path === '/_community-private/family-photo.png') return new Response('fixture', {headers: {'Content-Type': 'image/png'}})
      return new Response(null, {status: 404})
    } },
    AUTH_LIMITER: {
      idFromName: name => name,
      get: key => ({fetch: async input => {
        const path = new URL(input).pathname
        if (path === '/release') {
          attempts.set(key, (attempts.get(key) ?? 1) - 1)
          return new Response()
        }
        const count = attempts.get(key) ?? 0
        if (count >= 5) return Response.json({retryAfter: 300}, {status: 429})
        attempts.set(key, count + 1)
        return Response.json({id: 'reservation'})
      }}),
    },
  }
}

function request(env, path, {cookie, password, host = origin} = {}) {
  const headers = {}
  if (cookie) headers.Cookie = cookie
  if (password !== undefined) Object.assign(headers, { Origin: host, 'Content-Type': 'application/json' })
  return onRequest({ env, request: new Request(host + path, {headers,
    ...(password !== undefined && {method: 'POST', body: JSON.stringify({password})}),
  }) })
}

async function login(env, area) {
  const family = area === 'family'
  const response = await request(env, family ? '/familie/api/login' : '/api/auth/login', {
    password: family ? env.FAMILY_PASSWORD : env.AUTH_PASSWORD,
  })
  assert.equal(response.status, 200)
  const header = response.headers.get('Set-Cookie')
  assert.match(header, /HttpOnly; Secure; SameSite=Strict|Secure; HttpOnly; SameSite=Strict/)
  return header.split(';')[0]
}

test('public demo uses only immutable examples and never reads configured media or downloads', async () => {
  const env = {...environment({gift: {title: 'Private fixture', download: true}, family: {greeting: 'Private fixture', image: true}}), COMMUNITY_MODE: 'demo'}
  const story = await request(env, '/api/gift/story')
  assert.equal(story.status, 200)
  assert.equal((await story.json()).download, false)
  assert.doesNotMatch(await (await request(env, '/familie/api/session')).text(), /Private fixture/)
  for (const path of ['/api/gift/download', '/api/gift/media/photo', '/familie/api/media/photo', '/_community-private/family-photo.png']) {
    assert.equal((await request(env, path)).status, 404)
  }
})

test('sessions are separated and only the authorized API serves family media', async () => {
  const env = environment({family:{image: true, music: true, signature: 'Example signature'}})
  const gift = await login(env, 'gift')
  const family = await login(env, 'family')
  assert.equal((await request(env, '/api/gift/story', {cookie: family})).status, 401)
  assert.equal((await request(env, '/familie/api/session', {cookie: gift})).status, 401)
  assert.equal((await request(env, '/familie/api/media/photo')).status, 401)
  assert.equal((await request(env, '/_community-private/family-photo.png', {cookie: family})).status, 404)
  const session = await (await request(env, '/familie/api/session', {cookie: family})).json()
  assert.equal(session.photo, true)
  assert.equal(session.rap, false)
  assert.equal(session.signature, 'Example signature')
  const media = await request(env, '/familie/api/media/photo', {cookie: family})
  assert.equal(media.status, 200)
  assert.match(media.headers.get('Cache-Control'), /no-store/)
})

test('countdown locks the gift and leaves the family immediately available', async () => {
  const release = '2100-12-24T00:00:00Z'
  const env = environment({gift:{release}})
  const gift = await login(env, 'gift')
  const family = await login(env, 'family')
  const status = await (await request(env, '/api/christmas/status', {cookie: gift})).json()
  assert.equal(status.releaseTime, Date.parse(release))
  assert.equal(status.released, false)
  for (const path of ['/api/gift/story', '/assets/story.js', '/api/gift/download']) {
    assert.equal((await request(env, path, {cookie: gift})).status, 403)
  }
  assert.equal((await request(env, '/familie/api/session', {cookie: family})).status, 200)
})

test('areas are individually disableable and missing settings fail closed', async () => {
  assert.equal((await request(environment({gift:{enabled:false}}), '/')).status, 404)
  assert.equal((await request(environment({family:{enabled:false}}), '/familie/')).status, 404)
  assert.equal((await request(environment({gift:{release:'invalid'}}), '/api/gift/story')).status, 503)
  const env = environment()
  assert.equal((await request(env, '/', {host:'https://preview.example.test'})).status, 404)
  assert.equal((await request({...env, AUTH_LIMITER: undefined}, '/api/auth/login', {password:env.AUTH_PASSWORD})).status, 503)
})

test('optional download only serves the configured fixed object after authorization', async () => {
  const env = environment({gift:{download:true}})
  const cookie = await login(env, 'gift')
  assert.equal((await request(env, '/api/gift/download', {cookie})).status, 404)
  env.GIFT_FILES = {get: async key => {
    assert.equal(key, 'gift.bin')
    return new Response('fixture')
  }}
  assert.equal((await request(env, '/api/gift/download')).status, 401)
  const download = await request(env, '/api/gift/download', {cookie})
  assert.match(download.headers.get('Content-Disposition'), /^attachment/)
  assert.equal(await download.text(), 'fixture')
})

test('login limiter stays active with independent counters', async () => {
  const env = environment()
  for (let n = 0; n < 5; n++) assert.equal((await request(env, '/api/auth/login', {password:'invalid-fixture'})).status, 401)
  assert.equal((await request(env, '/api/auth/login', {password:'invalid-fixture'})).status, 429)
  assert.ok(await login(env, 'family'))
})

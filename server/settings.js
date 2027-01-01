import example from './example.json' with { type: 'json' }

const text = (input, fallback, max = 600) =>
  typeof input === 'string' && input.trim() && input.length <= max ? input : fallback

export function settings(env) {
  const demo = env.COMMUNITY_MODE === 'demo'
  if (demo || env.CHRISTMAS_CONFIG === undefined) return { ...example, demo }
  const data = typeof env.CHRISTMAS_CONFIG === 'string' ? JSON.parse(env.CHRISTMAS_CONFIG) : env.CHRISTMAS_CONFIG
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid settings')
  const g = data.gift ?? {}
  const f = data.family ?? {}
  const release = Object.hasOwn(g, 'release') ? g.release : example.gift.release
  const validRelease = release === null || (typeof release === 'string' &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(release) &&
    Number.isFinite(Date.parse(release)) && new Date(release).toISOString() === release.replace(/Z$/, '.000Z'))
  if (!validRelease) throw new Error('Invalid release time')
  return {
    demo, gift: {
      enabled: g.enabled !== false,
      release,
      recipient: text(g.recipient, example.gift.recipient, 110),
      heading: text(g.heading, example.gift.heading, 110),
      letter: Array.isArray(g.letter) && g.letter.length && g.letter.length <= 12
        && g.letter.every(x => typeof x === 'string' && x.trim() && x.length <= 1000)
        ? g.letter : example.gift.letter,
      signature: text(g.signature, example.gift.signature, 180),
      title: text(g.title, example.gift.title, 110),
      description: text(g.description, example.gift.description),
      image: g.image === true,
      music: g.music === true,
      download: g.download === true,
    },
    family: {
      enabled: f.enabled !== false,
      recipient: text(f.recipient, example.family.recipient, 110),
      heading: text(f.heading, example.family.heading, 110),
      greeting: text(f.greeting, example.family.greeting, 1200),
      signature: text(f.signature, example.family.signature, 180),
      postmark: {
        message: text(f.postmark?.message, example.family.postmark.message, 45),
        year: text(f.postmark?.year, example.family.postmark.year, 30),
      },
      music: f.music === true,
      image: f.image === true,
    },
  }
}

export const privateDirectory = '/_community-private/'
export const privateMedia = {
  giftPhoto: { name: 'gift-photo.png', type: 'image/png' },
  giftMusic: { name: 'gift-music.mp3', type: 'audio/mpeg' },
  familyPhoto: { name: 'family-photo.png', type: 'image/png' },
  familyMusic: { name: 'family-music.mp3', type: 'audio/mpeg' },
}

export const mediaRequest = (url, item, method, headers) =>
  new Request(new URL(privateDirectory + item.name, url), { method, headers })

export const scenes = ['ACCESS','INTRO','ENVELOPE','OPEN_LETTER','LETTER','TRAVEL','GIFT','OPEN_GIFT','REVEAL'] as const
export type Scene = typeof scenes[number]

export type GiftStory = {
  recipient: string
  heading: string
  letter: string[]
  signature: string
  title: string
  description: string
  image: boolean
  music: boolean
  download: boolean
  demo: boolean
}

export let story = {
  recipient: '', heading: '', letter: [] as string[], sender: '', title: '', description: '',
  skip: 'Überspringen', hint: 'Ein Brief wartet auf dich.', next: 'Weiter zur Überraschung',
  bow: 'Löse die goldene Schleife', download: 'Geschenk herunterladen', restart: 'Noch einmal erleben',
  music: { src: '', volume: .54 }, song: { src: '', title: 'Weihnachtsmusik', subtitle: '' },
  effects: { volume: .44 }, speed: 1, image: false, downloadEnabled: false, demo: false,
}

export function configureStory(data: GiftStory) {
  story = {
    ...story,
    recipient: data.recipient,
    heading: data.heading,
    letter: data.letter,
    sender: data.signature,
    title: data.title,
    description: data.description,
    song: { ...story.song, src: data.music ? '/api/gift/media/music' : '' },
    image: data.image,
    downloadEnabled: data.download,
    demo: data.demo,
  }
}

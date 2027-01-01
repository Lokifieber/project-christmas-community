import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { privateDirectory, privateMedia } from '../server/settings.js'

const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
function collect(entries, otherFiles = []) {
  const seen = new Set()
  const assets = new Set(otherFiles)
  function visit(key) {
    if (seen.has(key)) return
    seen.add(key)
    const entry = manifest[key]
    if (!entry) throw new Error('Missing build manifest entry: ' + key)
    for (const file of [entry.file, ...(entry.css ?? []), ...(entry.assets ?? [])]) assets.add('/' + file)
    for (const dependency of entry.imports ?? []) visit(dependency)
  }
  entries.forEach(visit)
  return assets
}
const publicFiles = collect(['index.html', 'familie/index.html'], ['/grain.svg', '/favicon.svg', '/winter-postcard.svg'])
const storyFiles = collect(['src/App.tsx', 'src/story.ts'])
await writeFile('dist/__access-manifest.json', JSON.stringify({
  publicFiles: [...publicFiles].sort(),
  storyFiles: [...storyFiles].filter(file => !publicFiles.has(file)).sort(),
}))

if (process.argv.includes('--private')) {
  const branch = process.env.CF_PAGES_BRANCH
  if ((process.env.CF_PAGES || branch) && branch !== (process.env.COMMUNITY_PRODUCTION_BRANCH || 'main')) {
    throw new Error('Private media builds are restricted to the production branch.')
  }
  await mkdir('dist' + privateDirectory, {recursive: true})
  const names = new Set(Object.values(privateMedia).map(item => item.name))
  for (const file of await readdir('private-media', {withFileTypes: true}).catch(error => {
    if (error.code === 'ENOENT') return []
    throw error
  })) {
    if (!file.isFile() || !names.has(file.name)) throw new Error('Unexpected item in private-media/')
    await copyFile('private-media/' + file.name, 'dist' + privateDirectory + file.name)
  }
}

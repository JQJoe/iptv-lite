import fs from 'node:fs'
import path from 'node:path'

const upstreamDir = path.resolve(process.argv[2] || 'upstream')
const registryPath = path.join(upstreamDir, 'extractors/registry.js')

let content = fs.readFileSync(registryPath, 'utf8')

const removeIds = [
  'youtubeLive',
  'xumo',
  'beijingScenic',
  'jlntvScenic',
  'hebtvScenic',
  'njtvScenic',
  'kankanewsScenic',
  'livechina',
  'ipanda',
]

// Remove import lines
for (const id of removeIds) {
  const re = new RegExp(`^import\\s+${id}\\s+from\\s+.*\\r?\\n`, 'gm')
  content = content.replace(re, '')
}
content = content.replace(/^import\s+radioModules\s+from\s+.*\r?\n/gm, '')

// Remove entries from MODULES array
for (const id of removeIds) {
  const re = new RegExp(`^\\s*${id},\\s*\\r?\\n`, 'gm')
  content = content.replace(re, '')
}
content = content.replace(/^\s*\.\.\.radioModules,\s*\r?\n/gm, '')

fs.writeFileSync(registryPath, content, 'utf8')

// Remove unused directories / files
const removePaths = [
  'extractors/ipanda',
  'extractors/radio',
  'extractors/livechina',
  'extractors/xumo',
  'extractors/youtube-live',
  'extractors/beijing/scenic.js',
  'extractors/jlntv/scenic.js',
  'extractors/hebtv/scenic.js',
  'extractors/njtv/scenic.js',
  'extractors/kankanews/scenic.js',
]
for (const rel of removePaths) {
  fs.rmSync(path.join(upstreamDir, rel), { recursive: true, force: true })
}

console.log('Stripped modules from extractors/registry.js successfully.')

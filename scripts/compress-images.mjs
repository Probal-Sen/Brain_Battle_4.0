// Put original photos in photos-original/, run "npm run images", then list them in src/content/sections.ts
import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'

await mkdir('public/photos', { recursive: true })
const files = (await readdir('photos-original')).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f))
for (const f of files) {
  const out = path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.webp'
  await sharp(path.join('photos-original', f)).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join('public/photos', out))
  console.log(`${f} -> public/photos/${out}`)
}
console.log(files.length ? 'Done.' : 'No images found in photos-original/.')

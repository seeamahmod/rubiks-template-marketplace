// Converts design exports in assets-src/ into optimized files in src/assets/.
// PNG/JPG -> WebP (thumbnails capped at 2x display size); SVGs are sanitized:
// inline style attributes, scripts, event handlers and foreign objects are removed so the
// strict CSP (no 'unsafe-inline') never has to make an exception.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const SRC = 'assets-src'
const OUT = 'src/assets'
const jobs = [
  { dir: 'thumbs', width: 624, quality: 82 },
  { dir: 'img', width: 400, quality: 88 },
  { dir: '.', width: 2600, quality: 82 },
]

function sanitizeSvg(svg) {
  return svg
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+="[^"]*"/gi, '')
    .replace(/\s(?:style|preserveAspectRatio|overflow)="[^"]*"/gi, '')
    .replace(/\s(?:xlink:)?href="(?!#)[^"]*"/gi, '')
}

for (const { dir, width, quality } of jobs) {
  const from = join(SRC, dir)
  const to = join(OUT, dir === '.' ? 'images' : dir)
  await mkdir(to, { recursive: true })
  for (const file of await readdir(from, { withFileTypes: true })) {
    if (!file.isFile() || !/\.(png|jpe?g)$/i.test(file.name)) continue
    const { name } = parse(file.name)
    await sharp(join(from, file.name))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(join(to, `${name}.webp`))
  }
}

await mkdir(join(OUT, 'svg'), { recursive: true })
for (const file of await readdir(join(SRC, 'svg'))) {
  if (!file.endsWith('.svg')) continue
  const svg = await readFile(join(SRC, 'svg', file), 'utf8')
  await writeFile(join(OUT, 'svg', file), sanitizeSvg(svg))
}
console.log('Images optimized.')

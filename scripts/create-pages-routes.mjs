import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const outputDirectory = 'dist'
const indexPath = join(outputDirectory, 'index.html')
const indexHtml = await readFile(indexPath, 'utf8')

for (const route of ['about', 'services', 'mission', 'vision']) {
  const routeDirectory = join(outputDirectory, route)
  await mkdir(routeDirectory, { recursive: true })
  await writeFile(join(routeDirectory, 'index.html'), indexHtml)
}

await copyFile(indexPath, join(outputDirectory, '404.html'))

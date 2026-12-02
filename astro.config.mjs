// @ts-check
import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { readdirSync, readFileSync } from 'node:fs'

// True when at least one essay in src/content/writing is not a draft.
// /writing always builds, but it stays out of the sitemap until then.
function hasPublishedEssay() {
  const dir = new URL('./src/content/writing/', import.meta.url)
  let files = []
  try {
    files = readdirSync(dir).filter((f) => /\.mdx?$/.test(f))
  } catch {
    return false
  }
  return files.some((f) => {
    const front = readFileSync(new URL(f, dir), 'utf8').split(/^---$/m)[1] ?? ''
    return !/^draft:\s*true\s*$/m.test(front)
  })
}
const published = hasPublishedEssay()

export default defineConfig({
  site: 'https://rafael.do',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap({ filter: (page) => published || !page.includes('/writing/') })],
})

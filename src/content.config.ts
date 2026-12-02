import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // 1 to 5 short points at the top of the essay. Keep each under ~15 words.
    tldr: z.array(z.string()).min(1).max(5),
    // Drafts render in `npm run dev` only. They are not built, listed or put in the feed.
    draft: z.boolean().default(false),
  }),
})

export const collections = { writing }

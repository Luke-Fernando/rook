import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    books: defineCollection({
      type: 'page',
      source: 'books/*.md',
      schema: z.object({
        title: z.string(),
        author: z.string(),
        gutenbergId: z.number(),
        cover: z.string(),
        description: z.string(),
      })
    })
  }
})

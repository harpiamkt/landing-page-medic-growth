import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const localized = z.object({ pt: z.string(), es: z.string() })

export default defineConfig({
  collections: {
    cases: defineCollection({
      label: 'Cases',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        specialty: localized,
        location: z.string(),
        country: z.enum(['es', 'br']),
        category: z.enum(['web', 'marketing', 'commercial']),
        summary: localized,
        image: fields.image().optional(),
        published: z.boolean(),
        challenge: localized.optional(),
        solution: localized.optional(),
        technical: z.object({
          description: localized,
          items: z.array(z.object({ title: localized, description: localized })),
        }).optional(),
      }),
    }),
  },
})

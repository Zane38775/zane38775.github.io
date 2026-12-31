import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work/en' }),
  schema: z.object({
    slug: z.string(),
    index: z.string(),
    title: z.string(),
    category: z.string(),
    question: z.string(),
    summary: z.string(),
    role: z.string(),
    stage: z.string(),
    date: z.string(),
    lastVerified: z.string(),
    evidenceType: z.string(),
    diagramType: z.enum(['collar', 'lamp', 'pointcloud']),
    diagramCaption: z.string(),
    openQuestion: z.string(),
    emailSubject: z.string(),
  }),
});

export const collections = { work };

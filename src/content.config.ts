import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      summary: z.string(),
      category: z.enum([
        'Robotics',
        'AI & Vision',
        'Control & Simulation',
        'Hardware & IoT',
        'Software',
      ]),
      tags: z.array(z.string()),
      image: image().optional(),
      imagePublic: z.string().optional(),
      imageAlt: z.string(),
      video: z.string().optional(),
      repoUrl: z.string().url().optional(),
      externalUrl: z.string().url().optional(),
      externalLabel: z.string().optional(),
      downloadFile: z.string().optional(),
      downloadLabel: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number(),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    organization: z.string(),
    lab: z.string().optional(),
    labUrl: z.string().url().optional(),
    location: z.string(),
    period: z.string(),
    order: z.number(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    period: z.string(),
    grade: z.string(),
    thesis: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects, experience, education };

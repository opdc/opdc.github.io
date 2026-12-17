import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    author: z.string().default('OPDC'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    locale: z.enum(['ko', 'en']).default('ko'),
  }),
})

const leaders = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/leaders' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    image: z.string().optional().default(''),
    order: z.number().default(999),
    email: z.string().optional(),
    github: z.string().optional(),
    linkedin: z.string().optional(),
    locale: z.enum(['ko', 'en']).default('ko'),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['active', 'completed', 'archived']).default('active'),
    order: z.number().default(999),
    locale: z.enum(['ko', 'en']).default('ko'),
  }),
})

const releases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/releases' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    locale: z.enum(['ko', 'en']).default('ko'),
  }),
})

const videos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    videoId: z.string(), // 영상 ID 또는 재생목록 ID
    date: z.coerce.date(),
    description: z.string().optional(),
    thumbnail: z.string().optional(),
    type: z.enum(['video', 'shorts', 'playlist']).default('video'),
  }),
})

export const collections = {
  blog,
  leaders,
  projects,
  releases,
  videos,
}

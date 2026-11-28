import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const bilingualText = z.object({
  pt: z.string(),
  en: z.string(),
});

const members = defineCollection({
  loader: file('src/content/members.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    displayTitle: bilingualText,
    role: bilingualText,
    degree: bilingualText,
    photo: z.string().optional(),
    initials: z.string(),
    email: z.string().email().optional(),
    room: z.string().optional(),
    bio: bilingualText,
    cyberAreas: z.object({
      pt: z.array(z.string()),
      en: z.array(z.string()),
    }),
    links: z.object({
      lattes: z.string().url().optional(),
      scholar: z.string().url().optional(),
      orcid: z.string().url().optional(),
      homepage: z.string().url().optional(),
      dblp: z.string().url().optional(),
      github: z.string().url().optional(),
      linkedin: z.string().url().optional(),
    }),
    order: z.number(),
  }),
});

const students = defineCollection({
  loader: file('src/content/students.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    status: z.enum(['active', 'alumni']),
    level: z.enum(['phd', 'msc', 'specialization', 'undergrad', 'ic', 'extension']),
    advisorId: z.string(),
    advisorName: z.string(),
    topic: bilingualText,
    year: z.number().optional(),
    since: z.number().optional(),
    institution: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    id: z.string(),
    acronym: z.string().optional(),
    title: bilingualText,
    summary: bilingualText,
    status: z.enum(['active', 'completed']),
    period: bilingualText,
    startYear: z.number(),
    funding: z.string().optional(),
    coordinator: z.string(),
    team: z.array(z.string()),
    memberIds: z.array(z.string()),
    tags: z.object({
      pt: z.array(z.string()),
      en: z.array(z.string()),
    }),
  }),
});

const publications = defineCollection({
  loader: file('src/content/publications.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    type: z.enum(['journal', 'conference', 'chapter', 'workshop']),
    doi: z.string().optional(),
    pages: z.string().optional(),
    volume: z.string().optional(),
    memberIds: z.array(z.string()),
    keywords: z.array(z.string()),
    bibtex: z.string(),
  }),
});

export const collections = {
  members,
  students,
  projects,
  publications,
};

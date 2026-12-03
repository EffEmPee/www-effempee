import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const posts = defineCollection({
  // id = '<idioma>/<slug>', ex.: 'pt-br/ola-mundo'
  loader: glob({ base: "./src/content/posts", pattern: "{pt-br,en}/*.mdoc" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z
      .enum(["post", "note", "reading", "link", "personal"])
      .default("post"),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    externalUrl: z.url().nullish(),
    draft: z.boolean().default(false),
  }),
});

const home = defineCollection({
  loader: glob({ base: "./src/content", pattern: "home.yaml" }),
  schema: ({ image }) =>
    z.object({
      intro: z.string(),
      now: z.string().optional(),
      photo: image().optional(),
      fitnessDescription: z.string().optional(),
      stravaWidgetUrl: z.url().nullish(),
    }),
});

const about = defineCollection({
  loader: glob({ base: "./src/content", pattern: "about.mdoc" }),
  schema: ({ image }) =>
    z.object({
      photo: image().optional(),
      currentFocus: z.string().optional(),
      experience: z
        .array(
          z.object({
            company: z.string(),
            role: z.string(),
            location: z.string().optional(),
            start: z.string().optional(),
            end: z.string().optional(),
            description: z.string().optional(),
          }),
        )
        .default([]),
      education: z
        .array(
          z.object({
            institution: z.string(),
            degree: z.string().optional(),
            start: z.string().optional(),
            end: z.string().optional(),
          }),
        )
        .default([]),
      skills: z
        .array(
          z.object({
            category: z.string(),
            items: z.array(z.string()).default([]),
          }),
        )
        .default([]),
      contact: z
        .object({
          email: z.string().optional(),
          github: z.url().nullish(),
          linkedin: z.url().nullish(),
          x: z.url().nullish(),
        })
        .default({}),
    }),
});

export const collections = { posts, home, about };

import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content'; 
import { z } from 'astro/zod'

const works = defineCollection({
    loader: glob({pattern: "src/content/**/*.md"}),
    schema: ({image}) => z.object({
        title: z.string().max(50),
        slug: z.string(),
        client: z.string().max(50),
        projectType: z.string().max(50).optional(),
        category: z.enum([
            "AI & Machine Learning",
            "Generative AI",
            "Web Development",
            "Full-Stack Development",
            "IoT & Embedded Systems",
        ]),
        services: z.string().max(65),
        year: z.string().max(4).optional(),
        featuredImage: image(),
        detailImage: image().optional(),
        featuredImageFit: z.enum(["cover", "contain"]).default("cover"),
        imageTwo: image(),
        imageThree: image(),
        imageFour: image(),
        liveSite: z.url().optional(),
        repoUrl: z.url().optional(),
        referenceImages: z.array(z.object({
            src: z.url(),
            source: z.url(),
            title: z.string(),
            author: z.string(),
            license: z.url()
        })).optional(),
        description: z.string().max(350),
        isFeatured: z.boolean(),
        isDraft: z.boolean()
    })
})

export const collections = { works };

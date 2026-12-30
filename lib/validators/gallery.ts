import { z } from "zod";

export const galleryAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens."),
  titleEn: z.string().trim().min(2, "Title is required.").max(160),
  titleHi: z.string().trim().max(160).optional(),
  titleMr: z.string().trim().max(160).optional(),
  storyEn: z.string().trim().min(4, "Short story/caption is required.").max(2000),
  storyHi: z.string().trim().max(2000).optional(),
  storyMr: z.string().trim().max(2000).optional(),
  categorySlug: z.string().trim().min(1).max(60),
  howtoStepsEn: z.string().trim().max(2000).optional(),
  howtoStepsHi: z.string().trim().max(2000).optional(),
  howtoStepsMr: z.string().trim().max(2000).optional(),
  imageUrl: z.string().trim().min(1, "Please upload or provide an image URL.").max(600),
  imageAltEn: z.string().trim().min(3, "Alt text is required for accessibility.").max(240),
  imageAltHi: z.string().trim().max(240).optional(),
  imageAltMr: z.string().trim().max(240).optional(),
  sortOrder: z.number().int().min(0).max(9999).default(0),
  isPublished: z.boolean().default(false),
});

export type GalleryAdminInput = z.infer<typeof galleryAdminSchema>;

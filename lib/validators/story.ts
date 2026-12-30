import { z } from "zod";

export const storyAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens."),
  titleEn: z.string().trim().min(3, "Title is required.").max(180),
  titleHi: z.string().trim().max(180).optional(),
  titleMr: z.string().trim().max(180).optional(),
  summaryEn: z.string().trim().min(5, "Summary is required.").max(500),
  summaryHi: z.string().trim().max(500).optional(),
  summaryMr: z.string().trim().max(500).optional(),
  bodyEn: z.string().trim().max(4000).optional(),
  bodyHi: z.string().trim().max(4000).optional(),
  bodyMr: z.string().trim().max(4000).optional(),
  featuredName: z.string().trim().max(120).optional().nullable(),
  locationLabel: z.string().trim().max(120).default("Nagpur"),
  imageUrl: z.string().trim().max(600).optional().nullable(),
  imageAlt: z.string().trim().max(240).optional(),
  hasFeaturedConsent: z.literal(true, {
    errorMap: () => ({
      message: "Consent from the featured community member must be recorded before saving.",
    }),
  }),
  isFeaturedOnDashboard: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export type StoryAdminInput = z.infer<typeof storyAdminSchema>;

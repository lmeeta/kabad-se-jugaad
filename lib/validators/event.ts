import { z } from "zod";

export const eventAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens."),
  titleEn: z.string().trim().min(3, "English title is required.").max(160),
  titleHi: z.string().trim().max(160).optional(),
  titleMr: z.string().trim().max(160).optional(),
  summaryEn: z.string().trim().max(400).optional(),
  summaryHi: z.string().trim().max(400).optional(),
  summaryMr: z.string().trim().max(400).optional(),
  descriptionEn: z.string().trim().max(4000).optional(),
  descriptionHi: z.string().trim().max(4000).optional(),
  descriptionMr: z.string().trim().max(4000).optional(),
  location: z.string().trim().min(2, "Location is required.").max(200),
  startsAt: z.string().min(1, "Start date & time is required."),
  endsAt: z.string().optional().nullable(),
  coverImageUrl: z.string().trim().max(500).optional().nullable(),
  galleryUrls: z.array(z.string().trim().max(500)).max(20).optional(),
  isPublished: z.boolean().default(false),
  isPast: z.boolean().default(false),
});

export type EventAdminInput = z.infer<typeof eventAdminSchema>;

export const eventRegistrationSchema = z.object({
  eventId: z.string().uuid(),
  attendeeName: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, "Please enter a valid 10-digit mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  guestsCount: z.number().int().min(1).max(20).default(1),
  notes: z.string().trim().max(400).optional(),
  hasConsent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent so our team can confirm your RSVP." }),
  }),
  website: z.string().max(0).optional(),
  turnstileToken: z.string().optional(),
});

export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;

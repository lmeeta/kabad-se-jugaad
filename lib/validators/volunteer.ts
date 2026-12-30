import { z } from "zod";

export const VOLUNTEER_HEARD_ABOUT = [
  "whatsapp",
  "instagram",
  "friend_family",
  "college_company",
  "news_print",
  "walk_in",
  "other",
] as const;

export const VOLUNTEER_STATUSES = ["new", "contacted", "active", "inactive"] as const;

export const volunteerSignupSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, "Please enter a valid 10-digit phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  skills: z.string().trim().min(2, "Share a skill or area you want to help with.").max(250),
  availability: z.string().trim().min(2, "Please share when you are available.").max(160),
  affiliation: z.string().trim().max(160).optional(),
  heardAbout: z.enum(VOLUNTEER_HEARD_ABOUT),
  notes: z.string().trim().max(400).optional(),
  hasConsent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent so our coordinator can reach out." }),
  }),
  website: z.string().max(0).optional(),
  turnstileToken: z.string().optional(),
});

export type VolunteerSignupInput = z.infer<typeof volunteerSignupSchema>;

export const volunteerStatusUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(VOLUNTEER_STATUSES),
});

export type VolunteerStatusUpdateInput = z.infer<typeof volunteerStatusUpdateSchema>;

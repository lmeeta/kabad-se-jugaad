import { z } from "zod";

export const contactMessageSchema = z.object({
  senderName: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(3, "Please enter a subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please enter your message (at least 10 characters).")
    .max(2000),
  hasConsent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent so our team can respond to you." }),
  }),
  website: z.string().max(0).optional(), // Honeypot field must remain empty.
  turnstileToken: z.string().optional(),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

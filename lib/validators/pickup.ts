import { z } from "zod";

export const PREFERRED_SLOTS = [
  "morning_9_12",
  "afternoon_12_4",
  "evening_4_7",
  "weekend",
] as const;

export const PICKUP_STATUSES = ["new", "assigned", "collected", "cancelled"] as const;

export const pickupRequestSchema = z.object({
  donorName: z.string().trim().min(2, "Please enter your name.").max(100),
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
  area: z.string().trim().min(2, "Please enter your locality or area.").max(120),
  address: z.string().trim().min(5, "Please provide a pickup address or landmark.").max(300),
  itemTypes: z.array(z.string().trim().min(1)).min(1, "Select at least one item type."),
  preferredSlot: z.enum(PREFERRED_SLOTS),
  notes: z.string().trim().max(400).optional(),
  hasConsent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent so our team can contact you." }),
  }),
  website: z.string().max(0).optional(), // Honeypot field must remain empty.
  turnstileToken: z.string().optional(),
});

export type PickupRequestInput = z.infer<typeof pickupRequestSchema>;

export const pickupStatusUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(PICKUP_STATUSES),
  assignedTo: z.string().uuid().nullable().optional(),
});

export type PickupStatusUpdateInput = z.infer<typeof pickupStatusUpdateSchema>;

import { z } from "zod";

export const RECIPIENT_TYPES = [
  "individual",
  "partner_ngo",
  "school",
  "drive",
  "remote_outreach",
] as const;

export const distributionInputSchema = z
  .object({
    occurredOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD date format."),
    recipientType: z.enum(RECIPIENT_TYPES),
    area: z.string().trim().min(2, "Area is required.").max(120, "Area is too long."),
    categorySlug: z.string().trim().min(1, "Select an item category."),
    unit: z.enum(["kg", "count"]),
    weightKg: z.number().positive("Weight must be greater than 0.").max(50000).nullable(),
    itemCount: z.number().int().positive("Count must be at least 1.").max(50000).nullable(),
    beneficiariesCount: z.number().int().min(0, "Beneficiaries cannot be negative.").max(50000),
    eventLabel: z.string().trim().max(120).optional(),
    eventId: z.string().uuid().nullable().optional(),
    recipientContact: z.string().trim().max(160).optional(),
    notes: z.string().trim().max(500).optional(),
  })
  .superRefine((val, ctx) => {
    if (val.unit === "kg" && (val.weightKg === null || val.weightKg <= 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["weightKg"],
        message: "Enter weight in kg.",
      });
    }
    if (val.unit === "count" && (val.itemCount === null || val.itemCount <= 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["itemCount"],
        message: "Enter item count.",
      });
    }
  });

export type DistributionInput = z.infer<typeof distributionInputSchema>;

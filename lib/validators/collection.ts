import { z } from "zod";

export const UNIT_OPTIONS = ["kg", "count"] as const;

export const collectionInputSchema = z
  .object({
    occurredOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD date format."),
    area: z.string().trim().min(2, "Area is required.").max(120, "Area is too long."),
    categorySlug: z.string().trim().min(1, "Select an item category."),
    unit: z.enum(UNIT_OPTIONS),
    weightKg: z.number().positive("Weight must be greater than 0.").max(50000).nullable(),
    itemCount: z.number().int().positive("Count must be at least 1.").max(50000).nullable(),
    divertedKg: z.number().min(0, "Diverted weight cannot be negative.").max(50000),
    donorFamilyCount: z.number().int().min(0).max(5000).default(1),
    pickupRequestId: z.string().uuid().nullable().optional(),
    eventId: z.string().uuid().nullable().optional(),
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
    if (val.weightKg !== null && val.divertedKg > val.weightKg) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["divertedKg"],
        message: "Diverted weight cannot exceed collected weight.",
      });
    }
  });

export type CollectionInput = z.infer<typeof collectionInputSchema>;

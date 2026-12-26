import { z } from "zod";

export const baselineInputSchema = z.object({
  asOfDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD date format."),
  sourceNote: z.string().trim().min(5, "Describe the source of this opening baseline.").max(300),
  collectedKg: z.number().min(0).max(10000000),
  divertedKg: z.number().min(0).max(10000000),
  distributedKg: z.number().min(0).max(10000000),
  familiesParticipating: z.number().int().min(0).max(1000000),
  beneficiariesReached: z.number().int().min(0).max(1000000),
});

export type BaselineInput = z.infer<typeof baselineInputSchema>;

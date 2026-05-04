import { z } from "zod";

// Example validation schema — replace with your domain schemas
export const healthResponseSchema = z.object({
  message: z.string(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

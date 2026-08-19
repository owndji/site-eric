import { z } from "zod";

export { siteContentSchema } from "./content";
export type { SiteContentData } from "./content";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal(true),
  company: z.string().max(120).optional()
});

export type ContactInput = z.infer<typeof contactSchema>;

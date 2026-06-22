import { z } from "zod";

export const offerSchema = z.object({
  offer_category_id: z.coerce.number().min(1, "Category is required"),
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().min(3, "Slug is required"),
  description: z.string().optional().nullable(),
  badges: z.array(z.string()).optional(),
  season_label: z.string().optional().nullable(),
  country_code: z.string().optional().nullable(),
  price_from: z.coerce.number().optional().nullable(),
  price_currency: z
    .string()
    .length(3, "Currency must be 3 characters")
    .optional()
    .nullable(),
  deadline: z.string().optional().nullable(),
  status: z.boolean().default(false),
  // We'll keep details as any since different categories post wildly different keys
  // e.g. club_name vs league vs experience_type
  details: z.any().optional(),
  image: z.instanceof(File).optional(),
});

export type OfferFormValues = z.infer<typeof offerSchema>;

import { z } from "zod";

export const programSchema = z.object({
  program_category_id: z.coerce.number().min(1, "Category is required"),
  program_subcategory_id: z.coerce.number().min(1, "Subcategory is required"),
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().min(3, "Slug is required"),
  description: z.string().optional().nullable(),
  inclusions: z.string().optional().nullable(),
  highlights: z.array(z.string()).optional(),
  location: z.string().optional().nullable(),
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
  event_date: z.string().optional().nullable(),
  status: z.boolean().default(false),
  start_date: z.string().optional().nullable(),
  end_date: z.string().optional().nullable(),
  details: z.any().optional(),
  banner_image: z.instanceof(File).optional(),
});

export type ProgramFormValues = z.infer<typeof programSchema>;

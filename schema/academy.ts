import { z } from "zod";

export interface AcademyFormValues {
  name: string;
  slug: string;
  city: string;
  country_name: string;
  country_code: string;
  duration_label: string;
  age_min: number;
  age_max: number;
  price_from: number;
  price_currency: string;
  features: string[];
  has_accommodation: boolean;
  accepts_all_ages: boolean;
  status: boolean;
  header_image: File | null;
  images: File[];
  description?: string | null;
}

export const academySchema: z.ZodType<AcademyFormValues> = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters"),
  city: z.string().min(2, "City is required"),
  country_name: z.string().min(2, "Country name is required"),
  country_code: z.string().length(2, "Country code must be 2 characters (e.g., ES)"),
  duration_label: z.string().min(2, "Duration label is required (e.g., 2 weeks)"),
  age_min: z.coerce.number().min(5, "Minimum age must be at least 5"),
  age_max: z.coerce.number().min(5, "Maximum age must be at least 5"),
  price_from: z.coerce.number().min(0, "Price must be at least 0"),
  price_currency: z.string().length(3, "Currency must be 3 characters (e.g., EUR)"),
  features: z.array(z.string()).min(1, "At least one feature is required"),
  has_accommodation: z.boolean().default(false),
  accepts_all_ages: z.boolean().default(false),
  status: z.boolean().default(false),
  header_image: z.instanceof(File).nullable().default(null),
  images: z.array(z.instanceof(File)).default([]),
  description: z.string().optional().nullable(),
});

export const academyEntrySchema = z.object({
  full_name: z.string().min(3, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  age: z.coerce.number().min(5, "Age must be at least 5"),
  preferred_position: z.string().min(2, "Preferred position is required"),
});

export type AcademyEntryFormValues = z.infer<typeof academyEntrySchema>;

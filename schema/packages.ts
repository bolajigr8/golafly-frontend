import * as z from "zod";

export const packageSchema = z.object({
  name: z.string().min(3, "Package name must be at least 3 characters"),
  slug: z.string().min(3, "URL slug must be at least 3 characters"),
  category: z.string().min(1, "Please select a category"),
  location: z.string().min(2, "Location is required"),
  flag: z.string().optional(),
  cost: z
    .string()
    .min(1, "Cost is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price"),
  currency: z.string().min(1, "Currency is required"),
  availableSpots: z
    .string()
    .min(1, "Available spots is required")
    .regex(/^\d+$/, "Must be a number"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  overview: z.string().min(20, "Overview must be at least 20 characters"),
  features: z
    .array(z.string().min(1, "Feature cannot be empty"))
    .min(1, "Add at least one feature"),
  inclusions: z
    .array(z.string().min(1, "Inclusion cannot be empty"))
    .min(1, "Add at least one inclusion"),
  itinerary: z
    .array(
      z.object({
        title: z.string().min(1, "Day title is required"),
        description: z.string().min(1, "Description is required"),
      }),
    )
    .min(1, "Add at least one itinerary day"),
});

export type PackageFormValues = z.infer<typeof packageSchema>;

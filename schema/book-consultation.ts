import { z } from "zod";

export const bookConsultationSchema = z.object({
  program: z.string().min(1, "Please select a program"),
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(5, "Phone number is required"),
  country: z.string().min(1, "Please select a country"),
  preferredDate: z.string().min(1, "Please select a date"),
  preferredTime: z.string().min(1, "Please select a time slot"),
  message: z.string().optional(),
  acceptTerms: z.literal(true, {
    message: "You must agree to the terms",
  }),
});

export type BookConsultationFormData = z.infer<typeof bookConsultationSchema>;

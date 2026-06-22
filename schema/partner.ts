import * as z from "zod";

// City Partner Application Schema
export const cityPartnerSchema = z.object({
  // 1. Personal Information
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number must be at least 7 characters"),
  country: z.string().min(1, "Country is required"),

  // 2. Professional Background
  currentRole: z.string().min(2, "Current role is required"),
  areasOfExperience: z
    .array(z.string())
    .min(1, "Please select at least one area of experience"),
  areasOfExperienceOther: z.string().optional(),

  // 3. Local Capability
  localCapabilities: z
    .array(z.string())
    .min(1, "Please select at least one local capability"),

  // 4. Event Execution Plan
  eventExecutionPlan: z
    .string()
    .min(30, "Please describe your event plan (minimum 30 characters)"),

  // 5. Estimated Players for First Camp
  estimatedPlayers: z.enum(["10-30", "30-50", "50-100", "100+"], {
    message: "Please select estimated player count",
  }),

  // 6. Motivation & Availability
  motivation: z
    .string()
    .min(20, "Please tell us your motivation (minimum 20 characters)"),

  // CV / Portfolio upload (optional)
  cvFile: z.any().optional(),

  // Terms checkboxes
  isPartnership: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge this is a partnership, not employment",
  }),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to Golafly's terms and guidelines",
  }),
});

export type CityPartnerFormData = z.infer<typeof cityPartnerSchema>;

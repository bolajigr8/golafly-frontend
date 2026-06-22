import { z } from "zod";

export const playerRegistrationSchema = z.object({
  // Step 1 – Personal
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phoneNumber: z.string().min(5, "Phone number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  nationality: z.string().min(1, "Nationality is required"),
  countryOfResidence: z.string().min(1, "Country of residence is required"),
  passportNumber: z.string().optional(),
  city: z.string().optional(),
  fullAddress: z.string().optional(),

  // Step 2 – Football
  primaryPosition: z.string().min(1, "Primary position is required"),
  secondaryPosition: z.string().optional(),
  preferredFoot: z.string().min(1, "Preferred foot is required"),
  jerseyNumber: z.string().optional(),
  height: z.string().min(1, "Height is required"),
  weight: z.string().optional(),
  currentClub: z.string().optional(),
  levelPlayed: z.string().min(1, "Current level is required"),
  goals: z.array(z.string()).optional(),
  highlightVideo: z.string().optional(),

  // Step 3 – Documents (UI-only upload, URLs optional)
  passportPhotoUrl: z.string().optional(),
  actionPhotoUrl: z.string().optional(),
  passportDocumentUrl: z.string().optional(),
  medicalCertUrl: z.string().optional(),
  playerCvUrl: z.string().optional(),
  trainingReferenceUrl: z.string().optional(),

  // Step 4 – Emergency Contact
  emergencyContactName: z.string().min(2, "Contact name is required"),
  emergencyContactRelationship: z.string().min(1, "Relationship is required"),
  emergencyContactPhone: z.string().min(5, "Phone number is required"),
  emergencyContactEmail: z.string().optional(),
  additionalNotes: z.string().optional(),
});

export type PlayerRegistrationFormValues = z.infer<typeof playerRegistrationSchema>;

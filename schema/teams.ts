import { z } from "zod";

export const createTeamMemberSchema = z
  .object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    role: z.string().min(2, "Role is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string().min(8, "Confirm the password"),
  })
  .refine((values) => values.password === values.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

export const updateTeamMemberSchema = z.object({
  name: z.string().min(2, "Name is required").optional(),
  email: z.string().email("Valid email is required").optional(),
  role: z.string().min(2, "Role is required").optional(),
  password: z.string().min(8, "Password must be at least 8 characters").optional(),
  password_confirmation: z.string().optional(),
});

export type CreateTeamMemberFormValues = z.infer<typeof createTeamMemberSchema>;
export type UpdateTeamMemberFormValues = z.infer<typeof updateTeamMemberSchema>;

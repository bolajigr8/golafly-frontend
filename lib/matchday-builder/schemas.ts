import { z } from "zod";

export const matchStepSchema = z.object({
  selectedMatchId: z.string().min(1, "Please select a match"),
  selectedTicketCategoryId: z
    .string()
    .min(1, "Please select a ticket category"),
});

export const hotelStepSchema = z.object({
  selectedHotelId: z.string().min(1, "Please select a hotel"),
  nights: z.number().min(1).max(14),
});

export const extrasStepSchema = z.object({
  selectedExtraIds: z.array(z.string()),
});

export const paymentStepSchema = z.object({
  guests: z.number().min(1).max(10),
  paymentMethod: z.enum(["card", "paypal"]),
  cardName: z.string().optional(),
  cardNumber: z.string().optional(),
  expiry: z.string().optional(),
  cvc: z.string().optional(),
  agreedToTerms: z.literal(true, {
    message: "You must agree to the terms",
  }),
});

export const matchdayBookingSchema = z.object({
  match: matchStepSchema,
  hotel: hotelStepSchema,
  extras: extrasStepSchema,
  payment: paymentStepSchema,
});

export type MatchdayBookingFormData = z.infer<typeof matchdayBookingSchema>;

export const STEP_FIELD_MAP: Record<number, string[]> = {
  1: ["match.selectedMatchId", "match.selectedTicketCategoryId"],
  2: ["hotel.selectedHotelId", "hotel.nights"],
  3: ["extras.selectedExtraIds"],
  4: [
    "payment.guests",
    "payment.paymentMethod",
    "payment.cardName",
    "payment.cardNumber",
    "payment.expiry",
    "payment.cvc",
    "payment.agreedToTerms",
  ],
};

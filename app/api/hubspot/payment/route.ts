import { NextRequest, NextResponse } from "next/server";
import { z, ZodError } from "zod";

import { mapPaymentToHubSpot } from "@/lib/hubspot-mappers";
import { propertiesToFormFields, submitHubSpotForm } from "@/lib/hubspot-forms";
import { HubSpotFormGuids } from "@/lib/hubspot-form-guids";
import { hubspotContextFromRequest, serverError, validationError } from "@/app/api/hubspot/_shared";
import { findContactIdByEmail, createDealForContact } from "@/lib/hubspot-crm";

const paymentSchema = z.object({
  full_name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  country: z.string().min(1),
  guests: z.number().int().min(1),
  program_id: z.number().int().min(1),
  program_name: z.string().min(1),
  program_location: z.string().min(1),
  program_dates: z.string().min(1),
  price_per_person: z.number().min(0),
  total_amount: z.number().min(0),
  currency: z.string().min(1),
  payment_date: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const payload = paymentSchema.parse(body);
    const properties = mapPaymentToHubSpot(payload);
    const result = await submitHubSpotForm({
      formGuid: HubSpotFormGuids.paymentConfirmed(),
      fields: propertiesToFormFields(properties),
      context: hubspotContextFromRequest(request),
    });

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: `HubSpot submission failed (${result.status})`, details: result.error },
        { status: 502 },
      );
    }

    // Create a Deal so the payment appears in HubSpot's Revenue/Deals view.
    // We fire-and-forget after a short lookup; a failure here doesn't block the response.
    const contactId = await findContactIdByEmail(payload.email).catch(() => null);
    await createDealForContact(
      {
        dealname: `${payload.program_name} – ${payload.full_name}`,
        amount: payload.total_amount,
        closedate: new Date(payload.payment_date).toISOString(),
        deal_currency_code: payload.currency.toUpperCase(),
      },
      contactId,
    ).catch(() => {
      // non-fatal — payment already recorded, deal creation is best-effort
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ZodError) return validationError(error);
    return serverError(error instanceof Error ? error.message : "Unknown error");
  }
}

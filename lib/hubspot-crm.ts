const HUBSPOT_CRM_BASE_URL = "https://api.hubapi.com";

function getHubSpotAccessToken(): string {
  return process.env.HUBSPOT_ACCESS_TOKEN ?? "";
}

async function crmRequest(path: string, init: RequestInit): Promise<Response> {
  return fetch(`${HUBSPOT_CRM_BASE_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${getHubSpotAccessToken()}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
}

export async function findContactIdByEmail(email: string): Promise<string | null> {
  const response = await crmRequest("/crm/v3/objects/contacts/search", {
    method: "POST",
    body: JSON.stringify({
      filterGroups: [
        { filters: [{ propertyName: "email", operator: "EQ", value: email }] },
      ],
      properties: ["email"],
      limit: 1,
    }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data?.results?.[0]?.id ?? null;
}

export interface HubSpotDealProperties {
  dealname: string;
  amount: number;
  closedate: string;
  dealstage?: string;
  pipeline?: string;
  deal_currency_code?: string;
}

export async function createDealForContact(
  properties: HubSpotDealProperties,
  contactId: string | null,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const body: Record<string, unknown> = {
    properties: {
      dealstage: "closedwon",
      pipeline: "default",
      ...properties,
    },
  };

  if (contactId) {
    body.associations = [
      {
        to: { id: contactId },
        // HUBSPOT_DEFINED associationTypeId 3 = Deal → Contact
        types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }],
      },
    ];
  }

  const response = await crmRequest("/crm/v3/objects/deals", {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (response.ok) {
    const data = await response.json();
    return { ok: true, id: data.id };
  }

  const text = await response.text().catch(() => "");
  return { ok: false, error: text || `CRM API error ${response.status}` };
}

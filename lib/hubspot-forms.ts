const HUBSPOT_FORMS_BASE_URL = 'https://api.hsforms.com'

export type HubSpotFormFieldValue = string | number | boolean

export interface HubSpotFormField {
  objectTypeId?: '0-1'
  name: string
  value: HubSpotFormFieldValue
}

export interface HubSpotFormContext {
  hutk?: string
  ipAddress?: string
  pageUri?: string
  pageName?: string
}

function getHubSpotPortalId(): string {
  const portalId = process.env.HUBSPOT_PORTAL_ID
  if (!portalId) throw new Error('Missing env var: HUBSPOT_PORTAL_ID')
  return portalId
}

function getHubSpotFormsAccessToken(): string {
  const token =
    process.env.HUBSPOT_FORMS_ACCESS_TOKEN ?? process.env.HUBSPOT_ACCESS_TOKEN
  if (!token)
    throw new Error(
      'Missing env var: HUBSPOT_FORMS_ACCESS_TOKEN or HUBSPOT_ACCESS_TOKEN',
    )
  return token
}

async function hubspotFormsRequest(
  url: string,
  init: RequestInit,
): Promise<Response> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${getHubSpotFormsAccessToken()}`,
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
    cache: 'no-store',
  })
  return response
}

export function propertiesToFormFields(
  properties: Record<string, unknown>,
): HubSpotFormField[] {
  const fields: HubSpotFormField[] = []
  for (const [name, raw] of Object.entries(properties)) {
    if (raw === undefined || raw === null || raw === '') continue
    const value =
      typeof raw === 'string' ||
      typeof raw === 'number' ||
      typeof raw === 'boolean'
        ? raw
        : JSON.stringify(raw)
    fields.push({ objectTypeId: '0-1', name, value })
  }
  return fields
}

export async function submitHubSpotForm(params: {
  formGuid: string
  fields: HubSpotFormField[]
  context?: HubSpotFormContext
  portalId?: string
}): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const portalId = params.portalId ?? getHubSpotPortalId()
  const url = `${HUBSPOT_FORMS_BASE_URL}/submissions/v3/integration/secure/submit/${portalId}/${params.formGuid}`
  const response = await hubspotFormsRequest(url, {
    method: 'POST',
    body: JSON.stringify({
      fields: params.fields,
      context: params.context,
    }),
  })
  if (response.ok) return { ok: true }
  const text = await response.text().catch(() => '')
  return {
    ok: false,
    status: response.status,
    error: text || 'HubSpot forms submission failed',
  }
}

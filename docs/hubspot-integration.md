# HubSpot Integration (Forms GUID per landing form)

## Why this approach

For the landing pages we submit leads via **HubSpot Forms API** so each landing form maps to a **specific HubSpot form GUID** (clean separation for sales reporting).

Implementation lives in:

- Server submit helper: [`lib/hubspot-forms.ts`](../lib/hubspot-forms.ts)
- GUID mapping (env-backed): [`lib/hubspot-form-guids.ts`](../lib/hubspot-form-guids.ts)
- API routes: [`app/api/hubspot/*/route.ts`](../app/api/hubspot)

## HubSpot setup

1. Create the HubSpot forms you want (one per landing-page form).
2. Copy the **Form GUID** for each form.
3. Copy your **Portal ID**.
4. Create a HubSpot private app token with **forms submission** access (Forms API).

## Environment variables

Add to `.env.local` (server-side only):

```bash
HUBSPOT_PORTAL_ID=12345678
HUBSPOT_FORMS_ACCESS_TOKEN=pat-xxxx

HUBSPOT_FORM_GUID_APPLY_FOOTBALL_TOURISM=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
HUBSPOT_FORM_GUID_APPLY_SPORTS_MARKETING=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
HUBSPOT_FORM_GUID_APPLY_PLAYER_MANAGEMENT=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
HUBSPOT_FORM_GUID_PARTNER_APPLY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
HUBSPOT_FORM_GUID_BOOK_CONSULTATION=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
HUBSPOT_FORM_GUID_PLAYER_REGISTRATION=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

## Implemented API routes (landing forms)

- `POST /api/hubspot/apply-football-tourism`
- `POST /api/hubspot/apply-sports-marketing`
- `POST /api/hubspot/apply-player-management`
- `POST /api/hubspot/consultation`
- `POST /api/hubspot/partner`
- `POST /api/hubspot/player-registration`

## Adding a new landing form (checklist)

1. Create a HubSpot form and copy its GUID.
2. Add a new `HUBSPOT_FORM_GUID_...` env var.
3. Add a new getter to [`lib/hubspot-form-guids.ts`](../lib/hubspot-form-guids.ts).
4. Create/update the API route under `app/api/hubspot/<your-form>/route.ts`.

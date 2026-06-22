# HubSpot Forms (GUID-per-form) — Setup + Adding New Forms

This project submits landing-page leads to **HubSpot Forms API** so each landing form has its own **HubSpot Form GUID**. This keeps sales reporting clean and makes adding new forms repeatable.

## What you need to provide (copy/paste checklist)

- **Portal ID** (HubSpot account portal ID)
- **Form GUID** for each landing form you create
- **Internal field names** for the HubSpot form fields (examples: `email`, `firstname`, `lastname`, `phone`, `company`)
- A HubSpot private app token with **Forms** access

## Where the code lives

- **Server submit helper**: [`lib/hubspot-forms.ts`](../lib/hubspot-forms.ts)
- **GUID env mapping**: [`lib/hubspot-form-guids.ts`](../lib/hubspot-form-guids.ts)
- **Landing endpoints**: [`app/api/hubspot/*/route.ts`](../app/api/hubspot)
- **Frontend helper (optional)**: [`services/hubspot-forms.ts`](../services/hubspot-forms.ts)

## Environment variables

Add these to `.env.local` (server-side only, do not expose as `NEXT_PUBLIC_*`):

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

## How to get Portal ID + Form GUID

### Portal ID

You can get it from HubSpot account settings, or from the form embed snippet (it includes the portal/account id).

### Form GUID

1. In HubSpot go to **Marketing → Forms**
2. Click the form you created
3. Find the **Form ID** (GUID). Copy it.

Quick alternate way (from embed):

1. Open the form
2. Click **Share** or **Embed**
3. Copy embed code and look for:
   - `portalId: "12345678"`
   - `formId: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"`

## How to get the HubSpot “internal field names”

HubSpot form fields have internal names like `email`, `firstname`, `lastname`, `phone`, `company`, `jobtitle`.

To confirm the exact internal name:

1. Open the form in HubSpot editor
2. Click the field
3. Look for the field’s internal name / property mapping (HubSpot UI shows it in the field details)

If your submission succeeds but the values don’t appear in HubSpot, it’s usually because the internal name doesn’t match.

## Copy-paste internal names per landing form

Use these exact internal names in each HubSpot form.

### Shared base fields (recommended on every form)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`

### Apply Football Tourism (`/api/hubspot/apply-football-tourism`)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`
- `golafly_program_interest`
- `golafly_experience_type`
- `golafly_nationality`
- `golafly_needs_visa`
- `golafly_age`

### Apply Sports Marketing (`/api/hubspot/apply-sports-marketing`)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`
- `company`
- `jobtitle`
- `golafly_program_interest`
- `golafly_service_interest`
- `golafly_budget`
- `golafly_project_details`

### Apply Player Management (`/api/hubspot/apply-player-management`)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`
- `golafly_program_interest`
- `golafly_nationality`
- `golafly_player_position`
- `golafly_current_club`
- `golafly_preferred_foot`
- `golafly_training_link`
- `golafly_video_highlights`
- `golafly_height`
- `golafly_weight`

### Book Consultation (`/api/hubspot/consultation`)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`
- `golafly_program_interest`
- `golafly_preferred_date`
- `golafly_preferred_time`
- `golafly_consultation_message`

### Partner Apply (`/api/hubspot/partner`)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`
- `golafly_program_interest`
- `golafly_current_role`
- `golafly_areas_of_experience`
- `golafly_areas_of_experience_other`
- `golafly_local_capabilities`
- `golafly_event_execution_plan`
- `golafly_estimated_players`
- `golafly_motivation`

### Player Registration (`/api/hubspot/player-registration`)

- `email`
- `firstname`
- `lastname`
- `phone`
- `country`
- `golafly_source_form`
- `golafly_segment`
- `hs_lead_status`
- `golafly_lead_source`
- `golafly_program_interest`
- `golafly_date_of_birth`
- `golafly_age`
- `golafly_gender`
- `golafly_nationality`
- `golafly_passport_number`
- `golafly_full_address`
- `golafly_primary_position`
- `golafly_secondary_position`
- `golafly_height`
- `golafly_weight`
- `golafly_current_club`
- `golafly_level_played`
- `golafly_emergency_contact_name`

## Form key -> GUID env var map

- `apply-football-tourism` -> `HUBSPOT_FORM_GUID_APPLY_FOOTBALL_TOURISM`
- `apply-sports-marketing` -> `HUBSPOT_FORM_GUID_APPLY_SPORTS_MARKETING`
- `apply-player-management` -> `HUBSPOT_FORM_GUID_APPLY_PLAYER_MANAGEMENT`
- `partner` -> `HUBSPOT_FORM_GUID_PARTNER_APPLY`
- `consultation` -> `HUBSPOT_FORM_GUID_BOOK_CONSULTATION`
- `player-registration` -> `HUBSPOT_FORM_GUID_PLAYER_REGISTRATION`

## How submissions work in this repo

Each landing page form submits to one endpoint:

- `/api/hubspot/apply-football-tourism`
- `/api/hubspot/apply-sports-marketing`
- `/api/hubspot/apply-player-management`
- `/api/hubspot/consultation`
- `/api/hubspot/partner`
- `/api/hubspot/player-registration`

Each endpoint:

1. Validates input using Zod (schema in `schema/*`)
2. Maps the validated data to HubSpot field names (mappers in `lib/hubspot-mappers.ts`)
3. Submits to HubSpot using the correct GUID from `lib/hubspot-form-guids.ts`

## Adding a new landing form (repeatable steps)

### 1) Create the HubSpot form

- Add fields you want in HubSpot
- Copy the new form’s GUID
- Note the internal field names you used

### 2) Add an env var for the GUID

Add a new variable like:

```bash
HUBSPOT_FORM_GUID_MY_NEW_FORM=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

### 3) Add a getter in `lib/hubspot-form-guids.ts`

Add something like:

- `myNewForm: () => requireEnv("HUBSPOT_FORM_GUID_MY_NEW_FORM")`

### 4) Add a mapper function in `lib/hubspot-mappers.ts`

Create a function that returns an object of `{ [hubspotInternalFieldName]: value }`.

Example shape:

```ts
export function mapMyNewFormToHubSpot(data: MyNewFormValues) {
  return {
    email: data.email,
    firstname: data.firstName,
    lastname: data.lastName,
    phone: data.phone,
    // ... add your custom fields here ...
  };
}
```

### 5) Add the API route

Create: `app/api/hubspot/my-new-form/route.ts` by copying an existing route and swapping:

- the Zod schema you parse
- the mapper function you call
- the GUID getter you use

### 6) Frontend usage

Either call the endpoint directly:

```ts
await fetch("/api/hubspot/my-new-form", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
```

Or use the helper service:

```ts
import { HubSpotFormsService } from "@/services/hubspot-forms";
await HubSpotFormsService.submit("/api/hubspot/my-new-form" as any, values);
```

## Troubleshooting

- **502 from your API route**: usually means HubSpot rejected the submission (bad GUID, wrong token scope, wrong field name).
- **Submission OK but missing fields in HubSpot**: internal field name mismatch.
- **Token errors**: ensure `HUBSPOT_FORMS_ACCESS_TOKEN` is present server-side and has Forms permissions.


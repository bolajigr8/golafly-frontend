export type HubSpotLandingFormEndpoint =
  | "/api/hubspot/apply-football-tourism"
  | "/api/hubspot/apply-sports-marketing"
  | "/api/hubspot/apply-player-management"
  | "/api/hubspot/consultation"
  | "/api/hubspot/partner"
  | "/api/hubspot/player-registration";

export class HubSpotFormsService {
  public static async submit<T extends object>(
    endpoint: HubSpotLandingFormEndpoint,
    payload: T,
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) return { ok: true };
      const text = await res.text().catch(() => "");
      return { ok: false, error: text || `Request failed (${res.status})` };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : "Unknown error" };
    }
  }
}


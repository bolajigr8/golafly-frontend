function getEnv(name: string, fallback: string): string {
  return process.env[name] ?? fallback
}

export const HubSpotFormGuids = {
  applyFootballTourism: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_APPLY_FOOTBALL_TOURISM',
      'c785dc88-1e02-42de-af88-3c853ec29efa',
    ),
  applySportsMarketing: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_APPLY_SPORTS_MARKETING',
      'cf3f7ba2-9f5e-4c7e-b12d-f6f5bb64e572',
    ),
  applyPlayerManagement: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_APPLY_PLAYER_MANAGEMENT',
      '1a17b554-f4ab-4b29-ba05-8d80ce7e3b73',
    ),
  partnerApply: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_PARTNER_APPLY',
      'f224a900-cee0-4f13-ae02-462533cd2693',
    ),
  bookConsultation: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_BOOK_CONSULTATION',
      '8b46835c-6e35-488a-b1b0-830f763064e9',
    ),
  playerRegistration: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_PLAYER_REGISTRATION',
      'df03e9a3-3489-4106-aa2d-5610e86509f0',
    ),
  paymentConfirmed: () =>
    getEnv(
      'HUBSPOT_FORM_GUID_PAYMENT_CONFIRMED',
      'c785dc88-1e02-42de-af88-3c853ec29efa',
    ),
  exitIntent: () => getEnv('HUBSPOT_FORM_GUID_EXIT_INTENT', ''),
}

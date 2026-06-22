import type {
  FootballTourismFormData,
  PlayerManagementFormData,
  SportsMarketingFormData,
} from '@/schema/applynow'
import type { BookConsultationFormData } from '@/schema/book-consultation'
import type { CityPartnerFormData } from '@/schema/partner'
import type { PlayerRegistrationFormValues } from '@/schema/player-registration'

export type HubSpotContactProperties = Record<
  string,
  string | number | boolean | null | undefined
>

const DEFAULT_LEAD_SOURCE = process.env.HUBSPOT_DEFAULT_LEAD_SOURCE ?? 'golafly'

function splitName(fullName: string): { firstName: string; lastName?: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return { firstName: 'Unknown' }
  if (parts.length === 1) return { firstName: parts[0] }
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') }
}

function baseProperties(input: {
  email: string
  fullName: string
  phone?: string
  country?: string
  sourceForm: string
  segment: string
}): HubSpotContactProperties {
  const { firstName, lastName } = splitName(input.fullName)
  return {
    email: input.email,
    firstname: firstName,
    lastname: lastName,
    phone: input.phone,
    country: input.country,
    golafly_source_form: input.sourceForm,
    golafly_segment: input.segment,
    hs_lead_status: 'NEW',
    golafly_lead_source: DEFAULT_LEAD_SOURCE,
  }
}

export function mapFootballTourismToHubSpot(
  data: FootballTourismFormData,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: `${data.fullName} ${data.lastName}`.trim(),
      phone: data.phone,
      country: data.country,
      sourceForm: 'apply_football_tourism',
      segment: 'Tourism Player',
    }),
    golafly_program_interest: 'football_tourism',
    golafly_experience_type: data.experienceType,
    golafly_nationality: data.nationality,
    golafly_needs_visa: data.needsVisa,
    golafly_age: data.age,
  }
}

export function mapSportsMarketingToHubSpot(
  data: SportsMarketingFormData,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      country: data.country,
      sourceForm: 'apply_sports_marketing',
      segment: 'Sport Marketing',
    }),
    company: data.companyName,
    jobtitle: data.position,
    golafly_program_interest: 'sports_marketing',
    golafly_service_interest: data.serviceInterest,
    golafly_budget: data.budget,
    golafly_project_details: data.projectDetails,
  }
}

export function mapPlayerManagementToHubSpot(
  data: PlayerManagementFormData,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      country: data.country,
      sourceForm: 'apply_player_management',
      segment: 'Tourism Player',
    }),
    golafly_program_interest: 'player_management',
    golafly_nationality: data.nationality,
    golafly_player_position: data.position,
    golafly_current_club: data.currentClub,
    golafly_preferred_foot: data.preferredFoot,
    golafly_training_link: data.trainingLink,
    golafly_video_highlights: data.videoHighlights,
    golafly_height: data.height,
    golafly_weight: data.weight,
  }
}

export function mapConsultationToHubSpot(
  data: BookConsultationFormData,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      country: data.country,
      sourceForm: 'book_consultation',
      segment: 'Fan',
    }),
    golafly_program_interest: data.program,
    golafly_preferred_date: data.preferredDate,
    golafly_preferred_time: data.preferredTime,
    golafly_consultation_message: data.message,
  }
}

export function mapCityPartnerToHubSpot(
  data: CityPartnerFormData,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      country: data.country,
      sourceForm: 'partner_apply',
      segment: 'Partner',
    }),
    golafly_program_interest: 'city_partner',
    golafly_current_role: data.currentRole,
    golafly_areas_of_experience: data.areasOfExperience.join(', '),
    golafly_areas_of_experience_other: data.areasOfExperienceOther,
    golafly_local_capabilities: data.localCapabilities.join(', '),
    golafly_event_execution_plan: data.eventExecutionPlan,
    golafly_estimated_players: data.estimatedPlayers,
    golafly_motivation: data.motivation,
  }
}

export interface PaymentConfirmedData {
  full_name: string
  email: string
  phone: string
  country: string
  guests: number
  program_id: number
  program_name: string
  program_location: string
  program_dates: string
  price_per_person: number
  total_amount: number
  currency: string
  payment_date: string
}

export function mapPaymentToHubSpot(
  data: PaymentConfirmedData,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: data.full_name,
      phone: data.phone,
      country: data.country,
      sourceForm: 'payment_confirmed',
      segment: 'Tourism Player',
    }),
    hs_lead_status: 'CUSTOMER',
    golafly_program_interest: 'football_tourism',
    golafly_program_id: data.program_id,
    golafly_program_name: data.program_name,
    golafly_program_location: data.program_location,
    golafly_program_dates: data.program_dates,
    golafly_guests: data.guests,
    golafly_price_per_person: `${data.currency} ${data.price_per_person.toLocaleString()}`,
    golafly_amount_paid: `${data.currency} ${data.total_amount.toLocaleString()}`,
    golafly_currency: data.currency,
    golafly_payment_status: 'completed',
    golafly_payment_date: data.payment_date,
  }
}

export function mapPlayerRegistrationToHubSpot(
  data: PlayerRegistrationFormValues,
): HubSpotContactProperties {
  return {
    ...baseProperties({
      email: data.email,
      fullName: `${data.firstName} ${data.lastName}`.trim(),
      phone: data.phoneNumber,
      country: data.countryOfResidence,
      sourceForm: 'player_registration',
      segment: 'Tourism Player',
    }),
    golafly_program_interest: 'player_registration',
    golafly_date_of_birth: data.dateOfBirth,
    golafly_gender: data.gender,
    golafly_nationality: data.nationality,
    golafly_passport_number: data.passportNumber,
    golafly_city: data.city,
    golafly_full_address: data.fullAddress,
    golafly_primary_position: data.primaryPosition,
    golafly_secondary_position: data.secondaryPosition,
    golafly_preferred_foot: data.preferredFoot,
    golafly_jersey_number: data.jerseyNumber,
    golafly_height: data.height,
    golafly_weight: data.weight,
    golafly_current_club: data.currentClub,
    golafly_level_played: data.levelPlayed,
    golafly_goals: data.goals?.join(', '),
    golafly_video_highlights: data.highlightVideo,
    golafly_emergency_contact_name: data.emergencyContactName,
    golafly_emergency_contact_relationship: data.emergencyContactRelationship,
    golafly_emergency_contact_phone: data.emergencyContactPhone,
    golafly_emergency_contact_email: data.emergencyContactEmail,
    golafly_additional_notes: data.additionalNotes,
  }
}

// Exit Intent

export function mapExitIntentToHubSpot(data: {
  firstName: string
  email: string
  phone: string
}): HubSpotContactProperties {
  return {
    email: data.email,
    firstname: data.firstName,
    phone: data.phone,
    golafly_source_form: 'exit_intent_popup',
    golafly_segment: 'Unqualified Lead',
    hs_lead_status: 'NEW',
    golafly_lead_source: process.env.HUBSPOT_DEFAULT_LEAD_SOURCE ?? 'golafly',
  }
}

export enum QueryParams {
  tab = 'tab',
  program = 'program',
  programSubcategoryId = 'subcategoryId',
}

export type ProgramType =
  | 'football-tourism'
  | 'sports-marketing'
  | 'player-management'

export type SettingsPageType =
  | 'general'
  | 'account'
  | 'notifications'
  | 'security'
  | 'billing'

export type AcademyPageType = 'overview' | 'entry'
export type OffersPageType = 'overview' | 'applications' | 'categories'
export type ProgramsPageType = 'overview' | 'categories' | 'programs'
export type VacationPageType = 'view' | 'add'

export class Routes {
  // Auth routes
  static signIn = '/sign-in'
  static signUp = '/sign-up'

  // Landing pages
  static home = '/'
  static about = '/about'
  static faq = '/faq'
  static footballTourism = '/football-tourism'
  static playerManagement = '/player-management'
  static sportsMarketing = '/sports-marketing'
  static trialShowCase = '/trial-showcase'
  static matchdayExperiences = '/matchday-experiences'
  static iconicVenues = '/iconic-venues'
  static contactUs = '/contact-us'
  static offers = '/offers'
  static brandSponsorship = '/brand-sponsorship'
  static stadiumAdvertising = '/stadium-advertising'
  static footballActivations = '/football-activations'
  static academy = '/academy'
  static blog = '/blog'
  static bookConsultation = '/book-consultation'

  // Legal
  static legalTerms = '/legal/terms'
  static legalPrivacy = '/legal/privacy'
  static legalRefund = '/legal/refund'

  static blogDetail(slug: string) {
    return `${this.blog}/${slug}`
  }

  // Apply now with program tab
  static applyNow = '/apply-now'

  // Dashboard routes
  static dashboard = '/dashboard'
  static programs = '/programs'
  static applications = '/applications'
  static settings = '/settings'

  static applyNowWithProgram(program: ProgramType) {
    return `${this.applyNow}?${QueryParams.program}=${program}`
  }

  static applyNowWithProgramSubcategory(
    program: ProgramType,
    subcategoryId: number,
  ) {
    return `${this.applyNow}?${QueryParams.program}=${program}&${QueryParams.programSubcategoryId}=${subcategoryId}`
  }

  static settingsWithTab(tab: SettingsPageType) {
    return `${this.settings}?${QueryParams.tab}=${tab}`
  }

  static academyWithTab(tab: AcademyPageType) {
    return `${this.academyDashboard}?${QueryParams.tab}=${tab}`
  }

  static offersWithTab(tab: OffersPageType) {
    return `${this.offersDashboard}?${QueryParams.tab}=${tab}`
  }

  static programsWithTab(tab: ProgramsPageType) {
    return `${this.programsDashboard}?${QueryParams.tab}=${tab}`
  }

  static vacationManagementWithTab(tab: VacationPageType) {
    return `${this.vacationDashboard}?${QueryParams.tab}=${tab}`
  }

  static venueDetail(slug: string) {
    return `${this.iconicVenues}/${slug}`
  }

  static tourismPackages = '/tourism-packages'
  static programsDashboard = '/program-management'
  static academyDashboard = '/academy-management'
  static offersDashboard = '/offers-management'
  static vacationDashboard = '/work-management/vacation'
  static transactionsDashboard = '/transactions'
  static partnerApplicationsDashboard = '/partner-applications'
  static scoutingApplicationsDashboard = '/partner-applications'
  static playersDashboard = '/players'

  static packageDetail(id: string | number) {
    return `${this.tourismPackages}/${id}`
  }

  // Program routes
  static programCategory(categorySlug: string) {
    return `/program/${categorySlug}`
  }

  static programSubcategory(categorySlug: string, subcategoryId: number) {
    return `/program/${categorySlug}/${subcategoryId}`
  }

  // Landing program category pages (marketing pages)
  static programLandingCategory(categorySlug: string) {
    switch (categorySlug) {
      case 'football_tourism':
        return this.footballTourism
      case 'sports_marketing':
        return this.sportsMarketing
      case 'player_management':
        return this.playerManagement
      default:
        return this.programCategory(categorySlug)
    }
  }

  // Landing routes for known subcategories; fallback to generic `/program/...`
  static programLandingSubcategory(
    categorySlug: string,
    subcategorySlug: string,
    subcategoryId: number,
  ) {
    if (categorySlug === 'football_tourism') {
      if (subcategorySlug === 'trial_showcase_tours') return this.trialShowCase
      if (subcategorySlug === 'match_day_travel_experiences')
        return this.matchdayExperiences
      if (subcategorySlug === 'iconic_football_venues') return this.iconicVenues
    }

    if (categorySlug === 'sports_marketing') {
      if (subcategorySlug === 'brand_sponsorship') return this.brandSponsorship
      if (subcategorySlug === 'stadium_advertising')
        return this.stadiumAdvertising
      if (subcategorySlug === 'football_activations')
        return this.footballActivations
    }

    if (categorySlug === 'player_management') {
      return this.applyNowWithProgramSubcategory(
        'player-management',
        subcategoryId,
      )
    }

    // Player management and anything else: generic fallback
    return this.programSubcategory(categorySlug, subcategoryId)
  }

  static UnauthenticatedRoutes = [
    this.signIn,
    this.signUp,
    this.home,
    this.about,
    this.faq,
    this.footballTourism,
    this.playerManagement,
    this.sportsMarketing,
    this.trialShowCase,
    this.matchdayExperiences,
    this.iconicVenues,
    this.contactUs,
    this.offers,
    this.brandSponsorship,
    this.stadiumAdvertising,
    this.footballActivations,
    this.academy,
    this.blog,
    this.bookConsultation,
    this.applyNow,
    this.tourismPackages,
    this.packageDetail(':id'),
    this.venueDetail(':slug'),
  ]

  static AuthenticatedRoutes = [
    this.dashboard,
    this.programs,
    this.applications,
    this.settings,
    this.academyDashboard,
    this.offersDashboard,
    this.programsDashboard,
    this.vacationDashboard,
    this.transactionsDashboard,
    this.partnerApplicationsDashboard,
    this.scoutingApplicationsDashboard,
    this.playersDashboard,
  ]
}

export const QuickRooms_Routes = Routes

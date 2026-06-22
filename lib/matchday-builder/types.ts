export type BookingStep = 1 | 2 | 3 | 4;

export interface TicketCategory {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
  stadium: string;
  city: string;
  country: string;
  date: string;
  time: string;
  ticketCategories: TicketCategory[];
}

export interface HotelAmenity {
  icon: string;
  label: string;
}

export interface Hotel {
  id: string;
  name: string;
  image: string;
  stars: number;
  rating: number;
  ratingCount: number;
  distanceToStadium: string;
  amenities: HotelAmenity[];
  pricePerNight: number;
  tag?: "Best Value" | "Popular" | "Premium Pick";
}

export interface Extra {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface StepInfo {
  number: BookingStep;
  label: string;
  fields: string[];
}

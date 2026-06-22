// Re-export everything from the unified tourism-packages-data file
// for backward compatibility with existing imports
export {
  type TourismPackage as Venue,
  type PackageItinerary as VenueItinerary
} from "./tourism-packages-data";

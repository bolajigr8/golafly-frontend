/**
 * Program Category Configuration
 * Maps category IDs and subcategory slugs to display images and properties
 * Categories are fetched from API - this config only handles display mappings
 */

// Category display properties (fetched from API, used for styling/UI)
export const CATEGORY_DISPLAY_CONFIG: Record<
  number,
  {
    titleColor1: string;
    titleColor2: string;
    homePageImage: string;
  }
> = {
  1: {
    titleColor1: "var(--lp-text-heading)",
    titleColor2: "#e6b810",
    homePageImage: "/golafly/H2.png",
  },
  2: {
    titleColor1: "#e6b810",
    titleColor2: "#e6b810",
    homePageImage: "/golafly/h3.png",
  },
  3: {
    titleColor1: "var(--lp-text-heading)",
    titleColor2: "var(--lp-text-heading)",
    homePageImage: "/golafly/h4.png",
  },
};

// Subcategory slug to image mapping (used as fallback when API doesn't return image)
export const SUBCATEGORY_IMAGES: Record<string, string> = {
  trial_showcase_tours: "/golafly/FTH1.png",
  match_day_travel_experiences: "/golafly/HT2.png",
  iconic_football_venues: "/golafly/HT3.png",
  brand_sponsorship: "/golafly/SM1.png",
  stadium_advertising: "/golafly/SM2.png",
  football_activations: "/golafly/SM3.png",
  talent_identification: "/aef5841eac9f293d60fe7595003b1d86d78ec3e8.png",
  career_pathway_development: "/08fa64cfe2eae759c950e36ebdbb50c9ed80c7da.png",
  trial_to_contract_pipeline: "/f461bc19e4c0bffd9449e04628ecb4aa88815648.png",
};

export function getSubcategoryImage(slug: string): string {
  const normalizedSlug = slug.toLowerCase().replace(/\s+/g, "_");
  return SUBCATEGORY_IMAGES[normalizedSlug] || "/golafly/placeholder.png";
}

export function getCategoryDisplayConfig(categoryId: number) {
  return CATEGORY_DISPLAY_CONFIG[categoryId] || null;
}

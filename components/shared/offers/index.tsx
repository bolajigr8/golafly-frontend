"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Routes } from "@/routes";
import {
  useGetProgramCategories,
  useGetProgramsBySubcategory,
  useGetSubcategoriesByCategory,
} from "@/hooks/use-programs";
import type { Program } from "@/services/programs";
import { ProgramsService, type ProgramSubcategory } from "@/services/programs";
import { stripHtmlToText } from "@/lib/content-normalizers";
import { TrialCard, TrialCardMobile, type TrialOffer } from "./trial-card";
import {
  MatchdayCard,
  MatchdayCardMobile,
  type MatchdayOffer,
} from "./matchday-card";
import { VenueCard, VenueCardMobile, type VenueOffer } from "./venue-card";
import {
  SportsMarketingCard,
  SportsMarketingCardMobile,
  type SportsMarketingOffer,
} from "./sports-marketing-card";

// ─── Variant types ────────────────────────────────────────────
export type OffersVariant =
  | "trials"
  | "matchday"
  | "venues"
  | "sports-marketing"
  | "combo";

type BaseOffer = {
  id: number;
  offerType: string;
  countryCode: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  featured: boolean;
  window: string;
};

// ─── Mock data ────────────────────────────────────────────────
const trialsData: TrialOffer[] = [
  {
    id: 1,
    offerType: "trials",
    countryCode: "ES",
    title: "FC Barcelona Elite Academy Trial",
    description:
      "A premium trial opportunity with one of the world's most renowned academies, La Masia.",
    category: "Elite",
    categoryColor: "text-[#a7f3d0]",
    featured: true,
    window: "Summer 2026",
    location: "Barcelona, Spain",
    position: "Midfield / Forward",
    ageBand: "U16 – U18",
    deadline: "July 2026",
    benefits: ["Coaching report", "Video analysis"],
  },
  {
    id: 2,
    offerType: "trials",
    countryCode: "UK",
    title: "Manchester City Academy Open Trial",
    description:
      "An open trial for aspiring talent seeking a pathway into English football's elite system.",
    category: "Open",
    categoryColor: "text-[#cbdfff]",
    featured: false,
    window: "Autumn 2026",
    location: "Manchester, England",
    position: "All Positions",
    ageBand: "U15 – U17",
    deadline: "September 2026",
    benefits: ["Full scouting feedback", "Optional camp"],
  },
  {
    id: 3,
    offerType: "trials",
    countryCode: "DE",
    title: "Bayern Munich Youth Identification Camp",
    description:
      "Intensive identification camp run by Bayern Munich youth coaches for players U14–U16.",
    category: "Identification",
    categoryColor: "text-[#fde68a]",
    featured: true,
    window: "Winter 2026",
    location: "Munich, Germany",
    position: "Defender / Goalkeeper",
    ageBand: "U14 – U16",
    deadline: "November 2026",
    benefits: ["Performance metrics", "1-on-1 assessment"],
  },
];

const matchdayData: MatchdayOffer[] = [
  {
    id: 1,
    offerType: "matchday",
    countryCode: "DE",
    flag: "🇩🇪",
    title: "UEFA Champions League Final 2026 – VIP Experience",
    description:
      "The ultimate football hospitality experience. Secure your place at the pinnacle of European club football with exclusive access and premium seating.",
    category: "Final Match",
    categoryColor: "text-black",
    featured: true,
    window: "MAY 30, 2026",
    date: "MAY 30, 2026",
    competition: "Champions League",
    competitionNote: "(Final)",
    seating: "Category 1 Premium",
    seatingNote: "Longside Lower Tier",
    hospitality: "Pre & Post Match",
    hospitalityNote: "(Included)",
    venue: "Allianz Arena",
    venueLocation: "Munich, Germany",
    exclusivity: "Limited Availability",
    exclusivityNote: "Official Partner Allocation",
    addOns: "Hotel & Flight Options",
    price: "€4,500",
    priceUnit: "/ pp",
    buttonText: "RESERVE NOW",
    buttonHref: Routes.matchdayExperiences,
    includes: [
      "Gourmet dining experience",
      "Champagne reception",
      "Complimentary bar (wine/beer)",
    ],
    matchdayBenefits: [
      "Best available Category 1 seats",
      "Official match programme",
      "Commemorative gift",
      "Dedicated hostess service",
    ],
    image: "/cfa2fe62e08f97f1f9c749a14b37540691f770da.png",
    imageLabel: "THE PRIZE",
  },
  {
    id: 2,
    offerType: "matchday",
    countryCode: "ES",
    flag: "🇪🇸",
    title: "El Clásico VIP Hospitality – Bernabéu 2026",
    description:
      "Witness the greatest rivalry in world football live from premium hospitality at the Santiago Bernabéu.",
    category: "La Liga",
    categoryColor: "text-black",
    featured: true,
    window: "OCT 2026",
    date: "OCT 2026",
    competition: "La Liga",
    competitionNote: "(El Clásico)",
    seating: "VIP Box Seating",
    seatingNote: "Presidential Tribune",
    hospitality: "Pre & Post Match",
    hospitalityNote: "(Included)",
    venue: "Santiago Bernabéu",
    venueLocation: "Madrid, Spain",
    exclusivity: "Limited Availability",
    exclusivityNote: "VIP Partner Only",
    addOns: "Hotel & Flight Options",
    price: "€3,800",
    priceUnit: "/ pp",
    buttonText: "RESERVE NOW",
    buttonHref: Routes.matchdayExperiences,
    includes: [
      "Premium matchday dining",
      "Welcome champagne reception",
      "Open bar throughout",
    ],
    matchdayBenefits: [
      "VIP Box Category 1 seats",
      "Official match programme",
      "Club merchandise gift",
      "Personal match host",
    ],
    image: "/ed67b18cbb5cad7fbe7a8577818c9e30c59c1d3d.png",
    imageLabel: "EL CLÁSICO",
  },
  {
    id: 3,
    offerType: "matchday",
    countryCode: "IT",
    flag: "🇮🇹",
    title: "Serie A Derby della Madonnina – Milan 2026",
    description:
      "Experience the electric atmosphere of Inter vs AC Milan from the best seats at San Siro.",
    category: "Serie A",
    categoryColor: "text-black",
    featured: false,
    window: "NOV 2026",
    date: "NOV 2026",
    competition: "Serie A",
    competitionNote: "(Derby)",
    seating: "Category 1",
    seatingNote: "Poltroncine West Stand",
    hospitality: "Pre-Match Only",
    hospitalityNote: "(Included)",
    venue: "San Siro",
    venueLocation: "Milan, Italy",
    exclusivity: "Limited Availability",
    exclusivityNote: "Official Allocation",
    addOns: "Flight Options",
    price: "€2,200",
    priceUnit: "/ pp",
    buttonText: "RESERVE NOW",
    buttonHref: Routes.matchdayExperiences,
    includes: [
      "Pre-match Italian dining",
      "Welcome drinks",
      "Complimentary beer & wine",
    ],
    matchdayBenefits: [
      "Category 1 premium seats",
      "Official match programme",
      "Scarf & pin gift set",
      "Personal host",
    ],
    image: "",
    imageLabel: "DERBY",
  },
];

const venuesData: VenueOffer[] = [
  {
    id: 1,
    offerType: "venues",
    countryCode: "ES",
    flag: "🇪🇸",
    title: "Santiago Bernabéu Stadium Tour",
    description:
      "Experience the newly renovated Santiago Bernabéu, home to Real Madrid C.F. with a retractable roof and 360-degree screens.",
    category: "Madrid",
    categoryColor: "text-[#cbdfff]",
    featured: true,
    window: "AUG 2026",
    image: "/ed67b18cbb5cad7fbe7a8577818c9e30c59c1d3d.png",
    location: "Madrid, Spain",
    features: [
      "Home of Real Madrid C.F.",
      "Capacity: 81,044 Seats",
      "Museum & Stadium Tour Included",
    ],
    cost: "€1,300 EUR",
    slug: "santiago-bernabeu",
  },
  {
    id: 2,
    offerType: "venues",
    countryCode: "ES",
    flag: "🇪🇸",
    title: "Camp Nou – FC Barcelona Experience",
    description:
      "Tour the legendary Camp Nou, Europe's largest football stadium and the spiritual home of FC Barcelona.",
    category: "Barcelona",
    categoryColor: "text-[#cbdfff]",
    featured: false,
    window: "SEP 2026",
    image: "/b33ed5e63b71d6678c67b0f7cf8c3ff99389b424.png",
    location: "Barcelona, Spain",
    features: [
      "Home of FC Barcelona",
      "Europe's Largest Stadium",
      "Immersive Museum Experience",
    ],
    cost: "€1,400 EUR",
    slug: "camp-nou",
  },
  {
    id: 3,
    offerType: "venues",
    countryCode: "UK",
    flag: "🇬🇧",
    title: "Old Trafford – Manchester United Tour",
    description:
      "Visit the Theatre of Dreams, one of the most iconic football venues in history.",
    category: "Manchester",
    categoryColor: "text-[#cbdfff]",
    featured: false,
    window: "OCT 2026",
    image: "/d15d3752275f98e85ad54fd64adf66ae09d084f3.png",
    location: "Manchester, England",
    features: [
      "Home of Manchester United",
      "Capacity: 74,310 Seats",
      "Legends Museum Tour",
    ],
    cost: "€1,500 EUR",
    slug: "old-trafford",
  },
];

const sportsMarketingData: SportsMarketingOffer[] = [
  {
    id: 1,
    offerType: "sports-marketing",
    countryCode: "ES",
    flag: "🇪🇸",
    title: "La Liga Matchday LED Advertising – Spain",
    description:
      "High-visibility pitch-side LED exposure during live La Liga fixtures with broadcast and in-stadium reach.",
    category: "Featured",
    categoryColor: "text-[#a7f3d0]",
    featured: true,
    window: "2026 Season Window",
    league: "La Liga",
    leagueNote: "(Top Tier)",
    placement: "Pitch-Side LED Boards",
    exposure: "Per Match (Home Fixtures)",
    exposureNote: "",
    market: "Spain – National Broadcast",
    audienceReach: "45,000+",
    audienceReachNote: "Avg Stadium Attendance",
    audienceReachNote2: "Global TV & Digital Viewership",
    contentRights: "Broadcast screenshots + digital usage",
    price: "From €500,000",
    addOns: [
      "Content capture",
      "Social amplification",
      "Influencer matchday access",
    ],
    included: [
      "LED rotation scheduling",
      "Brand compliance approval",
      "Post-match exposure report",
      "Dedicated Golafly campaign manager",
    ],
    image: "/golafly/1770a13caccf97b7dde61d11c8464ea6fc5c5d3d.png",
    imageLabel: "GOLAFLY",
    buttonText: "GET IN TOUCH",
    buttonHref: Routes.sportsMarketing,
  },
  {
    id: 2,
    offerType: "sports-marketing",
    countryCode: "ES",
    flag: "🇪🇸",
    title: "Kit Sponsorship in La Liga Top Tier",
    description:
      "Become the front-of-shirt sponsor for a top La Liga team with maximum brand exposure across all competitions.",
    category: "Premium",
    categoryColor: "text-[#a7f3d0]",
    featured: true,
    window: "2026 Season Window",
    league: "La Liga",
    leagueNote: "(Top Tier)",
    placement: "Front-of-Shirt",
    exposure: "All Competitions",
    exposureNote: "",
    market: "Global – All Broadcast Markets",
    audienceReach: "500M+",
    audienceReachNote: "Global TV Audience",
    audienceReachNote2: "Social & Digital Reach",
    contentRights: "Full brand usage across club media",
    price: "From €2,500,000",
    addOns: [
      "Jersey launch event",
      "Player appearances",
      "Social media campaigns",
    ],
    included: [
      "Logo on all match kits",
      "Stadium branding package",
      "Digital content rights",
      "Dedicated account manager",
    ],
    image: "/golafly/1770a13caccf97b7dde61d11c8464ea6fc5c5d3d.png",
    imageLabel: "GOLAFLY",
    buttonText: "GET IN TOUCH",
    buttonHref: Routes.sportsMarketing,
  },
  {
    id: 3,
    offerType: "sports-marketing",
    countryCode: "ES",
    flag: "🇪🇸",
    title: "Stadium Billboard Advertising – LaLiga 2",
    description:
      "Promote your brand on billboards during LaLiga 2 matches with high in-stadium visibility and broadcast exposure.",
    category: "Standard",
    categoryColor: "text-[#cbdfff]",
    featured: false,
    window: "2026 Season Window",
    league: "LaLiga 2",
    leagueNote: "(Second Tier)",
    placement: "Stadium Billboards",
    exposure: "All Home Fixtures",
    exposureNote: "",
    market: "Spain – National Broadcast",
    audienceReach: "25,000+",
    audienceReachNote: "Avg Stadium Attendance",
    audienceReachNote2: "TV & Digital Viewership",
    contentRights: "In-stadium photo & video rights",
    price: "From €500,000",
    addOns: ["Content capture", "Match programme adverts", "VIP hospitality"],
    included: [
      "Billboard design support",
      "Season-long placement",
      "Post-match visibility report",
      "Dedicated Golafly campaign manager",
    ],
    image: "/golafly/1770a13caccf97b7dde61d11c8464ea6fc5c5d3d.png",
    imageLabel: "GOLAFLY",
    buttonText: "GET IN TOUCH",
    buttonHref: Routes.sportsMarketing,
  },
];

// ─── Tab config ───────────────────────────────────────────────
type TabKey = "trials" | "matchday" | "venues" | "sports-marketing";

const tabs: { key: TabKey; label: string }[] = [
  { key: "trials", label: "Showcase Trials" },
  { key: "matchday", label: "Matchday Adventures" },
  { key: "venues", label: "Legendary Venues" },
  { key: "sports-marketing", label: "Sports Marketing Strategies" },
];

function getDataForTab(tab: TabKey): BaseOffer[] {
  switch (tab) {
    case "trials":
      return trialsData;
    case "matchday":
      return matchdayData;
    case "venues":
      return venuesData;
    case "sports-marketing":
      return sportsMarketingData;
  }
}

// ─── Main component ───────────────────────────────────────────
interface OffersProps {
  variant?: OffersVariant;
  programCategorySlug?: string;
  programSubcategorySlug?: string;
}

const ProgramPreviewCard = ({ program }: { program: Program }) => {
  const detailLink = Routes.packageDetail(String(program.id));
  const imageSrc = program.gallery?.[0];
  const descriptionText = stripHtmlToText(program.description);

  return (
    <div className="bg-lp-bg-card border border-lp-border rounded-xl overflow-hidden">
      <Link href={detailLink} className="block relative h-[180px]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={program.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-lp-border-strong flex items-center justify-center">
            <p className="text-lp-text-muted text-sm">No image</p>
          </div>
        )}
      </Link>
      <div className="p-4 space-y-3">
        <Link href={detailLink} className="block">
          <h3 className="text-lp-text-heading text-[16px] font-semibold uppercase leading-tight hover:text-brand-gold-main transition-colors">
            {program.title}
          </h3>
        </Link>
        {program.location && (
          <p className="text-lp-text-subtle text-[13px]">
            📍 {program.location}
          </p>
        )}
        {descriptionText && (
          <p className="text-lp-text-muted text-[13px] line-clamp-2">
            {descriptionText}
          </p>
        )}
        <div className="pt-3 border-t border-lp-border flex items-center justify-between">
          <p className="text-lp-text-subtle text-[12px]">
            {program.price_currency} {program.price_from}
          </p>
          <Link href={detailLink} className="btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

const ProgramAwareOffers = ({
  programCategorySlug,
  programSubcategorySlug,
}: {
  programCategorySlug: string;
  programSubcategorySlug?: string;
}) => {
  const normalizeSlug = (value: string) =>
    value.trim().toLowerCase().replace(/_/g, "-");
  const isAllProgramsMode = normalizeSlug(programCategorySlug) === "all";

  const { data: categories = [], isLoading: isLoadingCategories } =
    useGetProgramCategories();
  const matchedCategory = isAllProgramsMode
    ? null
    : categories.find(
        (item) =>
          normalizeSlug(item.slug) === normalizeSlug(programCategorySlug),
      );
  const matchedCategoryId = matchedCategory?.id ?? 0;

  const { data: subcategoriesData, isLoading: isLoadingSubcategories } =
    useGetSubcategoriesByCategory(matchedCategoryId);

  const scopedSubcategories = subcategoriesData?.subcategories ?? [];
  const [allSubcategories, setAllSubcategories] = useState<
    ProgramSubcategory[]
  >([]);
  const [isLoadingAllSubcategories, setIsLoadingAllSubcategories] =
    useState(false);

  useEffect(() => {
    if (!isAllProgramsMode || categories.length === 0) return;

    let active = true;
    const loadAllSubcategories = async () => {
      setIsLoadingAllSubcategories(true);
      try {
        const enabledCategories = categories.filter(
          (category) => category.status,
        );
        const responses = await Promise.all(
          enabledCategories.map((category) =>
            ProgramsService.getSubcategoriesByCategory(category.id),
          ),
        );

        const merged = responses.flatMap(
          (response) => response.data?.subcategories ?? [],
        );
        const uniqueById = merged.reduce<ProgramSubcategory[]>(
          (acc, subcategory) => {
            if (
              !acc.some((item) => item.id === subcategory.id) &&
              subcategory.status
            ) {
              acc.push(subcategory);
            }
            return acc;
          },
          [],
        );

        if (active) {
          setAllSubcategories(uniqueById);
        }
      } catch {
        if (active) {
          setAllSubcategories([]);
        }
      } finally {
        if (active) {
          setIsLoadingAllSubcategories(false);
        }
      }
    };

    void loadAllSubcategories();

    return () => {
      active = false;
    };
  }, [isAllProgramsMode, categories]);

  const subcategories = isAllProgramsMode
    ? allSubcategories
    : scopedSubcategories;

  const slugSubcategory = programSubcategorySlug
    ? subcategories.find(
        (subcategory) =>
          normalizeSlug(subcategory.slug) ===
          normalizeSlug(programSubcategorySlug),
      )
    : undefined;

  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<
    number | null
  >(null);

  useEffect(() => {
    if (subcategories.length === 0) {
      setSelectedSubcategoryId(null);
      return;
    }

    if (slugSubcategory) {
      setSelectedSubcategoryId(slugSubcategory.id);
      return;
    }

    setSelectedSubcategoryId((prev) => {
      if (
        prev &&
        subcategories.some((subcategory) => subcategory.id === prev)
      ) {
        return prev;
      }
      return subcategories[0].id;
    });
  }, [subcategories, slugSubcategory]);

  const {
    data: programsBySubcategory = [],
    isLoading: isLoadingProgramsBySubcategory,
  } = useGetProgramsBySubcategory(selectedSubcategoryId ?? 0);
  const selectedPrograms = programsBySubcategory;
  const visiblePrograms = selectedPrograms.slice(0, 3);
  const isLoadingPrograms = isLoadingProgramsBySubcategory;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const currentProgram = visiblePrograms[currentIndex] ?? null;

  useEffect(() => {
    if (visiblePrograms.length === 0) {
      setCurrentIndex(0);
      setDirection(0);
      return;
    }
    if (currentIndex >= visiblePrograms.length) {
      setCurrentIndex(0);
      setDirection(0);
    }
  }, [visiblePrograms, currentIndex]);

  const handleNextProgram = useCallback(() => {
    if (visiblePrograms.length <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % visiblePrograms.length);
  }, [visiblePrograms.length]);

  const handlePrevProgram = useCallback(() => {
    if (visiblePrograms.length <= 1) return;
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + visiblePrograms.length) % visiblePrograms.length,
    );
  }, [visiblePrograms.length]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-20 lg:py-24 px-custom bg-lp-bg-deep overflow-hidden">
      <div className="container-custom">
        <div className="mb-8 lg:mb-10">
          <h2 className="text-lp-text-heading text-[22px] lg:text-[30px] font-semibold uppercase tracking-[1px] leading-[1.3]">
            Explore Programs by Subcategory
          </h2>
          <p className="text-lp-text-muted text-[13px] lg:text-[16px] leading-relaxed max-w-[700px] mt-2">
            Select a subcategory on the left to browse programs under{" "}
            {isAllProgramsMode
              ? "all categories"
              : (matchedCategory?.name ?? "this category")}
            .
          </p>
        </div>

        <div className="lg:hidden mb-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {subcategories.map((subcategory) => (
              <button
                key={subcategory.id}
                onClick={() => setSelectedSubcategoryId(subcategory.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-[12px] font-medium transition-all border ${
                  selectedSubcategoryId === subcategory.id
                    ? "bg-brand-gold-main text-black border-brand-gold-main font-semibold"
                    : "bg-lp-bg-card border-lp-border text-lp-text-muted"
                }`}
              >
                {subcategory.name}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex gap-6 items-start">
          <aside className="bg-lp-bg-card border border-lp-border rounded-xl p-4 w-[280px] shrink-0 flex flex-col gap-2 max-h-[560px] overflow-y-auto">
            {isLoadingCategories ||
            (!isAllProgramsMode && isLoadingSubcategories) ||
            (isAllProgramsMode && isLoadingAllSubcategories) ? (
              <p className="text-lp-text-muted text-sm">
                Loading subcategories...
              </p>
            ) : !isAllProgramsMode && !matchedCategory ? (
              <p className="text-lp-text-muted text-sm">
                Category not found for `{programCategorySlug}`.
              </p>
            ) : subcategories.length === 0 ? (
              <p className="text-lp-text-muted text-sm">
                No subcategories available for this category.
              </p>
            ) : (
              subcategories.map((subcategory) => (
                <button
                  key={subcategory.id}
                  onClick={() => setSelectedSubcategoryId(subcategory.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-[14px] font-medium transition-all ${
                    selectedSubcategoryId === subcategory.id
                      ? "bg-lp-bg-card-alt text-lp-text-heading font-semibold"
                      : "text-lp-text-muted hover:bg-lp-bg-alt hover:text-lp-text"
                  }`}
                >
                  {subcategory.name}
                </button>
              ))
            )}

            {visiblePrograms.length > 0 && (
              <div className="mt-auto pt-4 border-t border-lp-border">
                <div className="flex items-center justify-between">
                  <p className="text-lp-text-subtle text-[11px] uppercase tracking-[1px]">
                    {currentIndex + 1} / {visiblePrograms.length}
                  </p>
                  <div className="flex gap-1.5">
                    <button
                      onClick={handlePrevProgram}
                      className="bg-lp-bg-card border border-lp-border w-8 h-8 rounded-full flex items-center justify-center hover:bg-lp-bg-card-alt transition-colors disabled:opacity-50"
                      aria-label="Previous program"
                      disabled={visiblePrograms.length <= 1}
                    >
                      <ChevronLeft className="w-4 h-4 text-lp-text-muted" />
                    </button>
                    <button
                      onClick={handleNextProgram}
                      className="bg-lp-bg-card border border-lp-border w-8 h-8 rounded-full flex items-center justify-center hover:bg-lp-bg-card-alt transition-colors disabled:opacity-50"
                      aria-label="Next program"
                      disabled={visiblePrograms.length <= 1}
                    >
                      <ChevronRight className="w-4 h-4 text-lp-text-muted" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-1.5 justify-center mt-3">
                  {visiblePrograms.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentIndex
                          ? "w-[22px] bg-brand-gold-main"
                          : "w-3 bg-lp-border"
                      }`}
                      aria-label={`Go to program ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </aside>

          <div className="flex-1">
            {isLoadingPrograms ? (
              <div className="bg-lp-bg-card border border-lp-border rounded-xl p-6">
                <p className="text-lp-text-muted text-sm">
                  Loading programs...
                </p>
              </div>
            ) : visiblePrograms.length === 0 ? (
              <div className="bg-lp-bg-card border border-lp-border rounded-xl p-6">
                <p className="text-lp-text-muted text-sm">
                  No programs available for this subcategory yet.
                </p>
              </div>
            ) : (
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentProgram?.id ?? "program-empty"}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                >
                  {currentProgram ? (
                    <ProgramPreviewCard program={currentProgram} />
                  ) : null}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        <div className="lg:hidden">
          {isLoadingPrograms ? (
            <div className="bg-lp-bg-card border border-lp-border rounded-xl p-4">
              <p className="text-lp-text-muted text-xs text-center">
                Loading programs...
              </p>
            </div>
          ) : visiblePrograms.length === 0 ? (
            <div className="bg-lp-bg-card border border-lp-border rounded-xl p-4">
              <p className="text-lp-text-muted text-xs text-center">
                No programs available for this subcategory yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visiblePrograms.map((program) => (
                <ProgramPreviewCard key={program.id} program={program} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Offers = ({ variant = "combo", programCategorySlug }: OffersProps) => {
  const initialTab: TabKey =
    variant === "combo" ? "trials" : (variant as TabKey);

  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const offersData = getDataForTab(activeTab);
  const currentOffer = offersData[currentIndex] ?? null;

  const handleNext = useCallback(() => {
    if (offersData.length === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % offersData.length);
  }, [offersData.length]);

  const handlePrev = () => {
    if (offersData.length === 0) return;
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + offersData.length) % offersData.length,
    );
  };

  // Autoplay
  useEffect(() => {
    if (offersData.length <= 1) return;
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [handleNext, offersData.length, currentIndex]);

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setCurrentIndex(0);
    setDirection(0);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  const renderDesktopCard = (offer: BaseOffer) => {
    switch (activeTab) {
      case "matchday":
        return <MatchdayCard offer={offer as MatchdayOffer} />;
      case "venues":
        return <VenueCard offer={offer as VenueOffer} />;
      case "sports-marketing":
        return <SportsMarketingCard offer={offer as SportsMarketingOffer} />;
      default:
        return <TrialCard offer={offer as TrialOffer} />;
    }
  };

  const renderMobileCard = (offer: BaseOffer) => {
    switch (activeTab) {
      case "matchday":
        return <MatchdayCardMobile offer={offer as MatchdayOffer} />;
      case "venues":
        return <VenueCardMobile offer={offer as VenueOffer} />;
      case "sports-marketing":
        return (
          <SportsMarketingCardMobile offer={offer as SportsMarketingOffer} />
        );
      default:
        return <TrialCardMobile offer={offer as TrialOffer} />;
    }
  };

  const visibleTabs = tabs;

  if (programCategorySlug) {
    return <ProgramAwareOffers programCategorySlug={programCategorySlug} />;
  }

  return (
    <section className="relative py-20 lg:py-24 px-custom bg-lp-bg-deep overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8 lg:mb-10">
          <div className="flex flex-wrap gap-2 mb-3 lg:mb-4">
            <div className="bg-[rgba(238,181,91,0.16)] border border-[rgba(238,181,91,0.5)] px-3 py-1 rounded-full">
              <p className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.8px]">
                Discover New Possibilities
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-lp-text-heading text-[22px] lg:text-[30px] font-semibold uppercase tracking-[1px] leading-[1.3]">
              Explore All Opportunities
            </h2>
            <p className="text-lp-text-muted text-[13px] lg:text-[16px] leading-relaxed max-w-[523px]">
              Browse every opportunity in one place — from elite trial showcases
              and VIP matchday experiences to iconic stadium tours across
              Europe.
            </p>
          </div>
        </div>

        {/* Desktop Layout: Tab Sidebar + Content */}
        <div className="hidden lg:flex gap-6 min-h-[500px]">
          {/* Left Sidebar - Tabs */}
          <div className="bg-lp-bg-card border border-lp-border rounded-xl p-4 w-[280px] h-[500px] shrink-0 flex flex-col gap-2">
            {visibleTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`w-full text-left px-4 py-3 rounded-xl text-[14px] font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-lp-bg-card-alt text-lp-text-heading font-semibold"
                    : "text-lp-text-muted hover:bg-lp-bg-alt hover:text-lp-text"
                }`}
              >
                {tab.label}
              </button>
            ))}

            {/* Card navigation within tab */}
            <div className="mt-auto pt-4 border-t border-lp-border">
              <div className="flex items-center justify-between">
                <p className="text-lp-text-subtle text-[11px] uppercase tracking-[1px]">
                  {currentIndex + 1} / {offersData.length}
                </p>
                <div className="flex gap-1.5">
                  <button
                    onClick={handlePrev}
                    className="bg-lp-bg-card border border-lp-border w-8 h-8 rounded-full flex items-center justify-center hover:bg-lp-bg-card-alt transition-colors"
                    aria-label="Previous offer"
                  >
                    <ChevronLeft className="w-4 h-4 text-lp-text-muted" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-lp-bg-card border border-lp-border w-8 h-8 rounded-full flex items-center justify-center hover:bg-lp-bg-card-alt transition-colors"
                    aria-label="Next offer"
                  >
                    <ChevronRight className="w-4 h-4 text-lp-text-muted" />
                  </button>
                </div>
              </div>
              {/* Dots */}
              <div className="flex gap-1.5 justify-center mt-3">
                {offersData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > currentIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentIndex
                        ? "w-[22px] bg-brand-gold-main"
                        : "w-3 bg-lp-border"
                    }`}
                    aria-label={`Go to offer ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Content Area - Card */}
          <div className="flex-1 overflow-hidden">
            {currentOffer ? (
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={`${activeTab}-${currentOffer.id}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  className="bg-lp-bg-card border border-lp-border rounded-xl p-6 lg:p-10 h-full"
                >
                  {renderDesktopCard(currentOffer)}
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="bg-lp-bg-card border border-lp-border rounded-xl p-6 lg:p-10 h-full flex items-center justify-center">
                <p className="text-lp-text-muted text-sm">
                  No offers available for this category yet.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4 overflow-hidden">
          {/* Mobile Tab Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {visibleTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`shrink-0 px-4 py-2 rounded-full text-[12px] font-medium transition-all border ${
                  activeTab === tab.key
                    ? "bg-brand-gold-main text-black border-brand-gold-main font-semibold"
                    : "bg-lp-bg-card border-lp-border text-lp-text-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Mobile Card */}
          {currentOffer ? (
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={`${activeTab}-${currentOffer.id}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="bg-lp-bg-card border border-lp-border rounded-xl p-4"
              >
                {renderMobileCard(currentOffer)}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="bg-lp-bg-card border border-lp-border rounded-xl p-4">
              <p className="text-lp-text-muted text-xs text-center">
                No offers available for this category yet.
              </p>
            </div>
          )}

          {/* Mobile Nav */}
          {offersData.length > 1 && (
            <div className="flex items-center justify-between px-1">
              <div className="flex gap-1.5">
                {offersData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > currentIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    className={`h-[7px] rounded-full transition-all ${
                      idx === currentIndex
                        ? "w-5 bg-brand-gold-main"
                        : "w-3 bg-lp-border"
                    }`}
                    aria-label={`Go to offer ${idx + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={handlePrev}
                  className="bg-lp-bg-card border border-lp-border w-7 h-7 rounded-full flex items-center justify-center"
                  aria-label="Previous offer"
                >
                  <ChevronLeft className="w-4 h-4 text-lp-text-muted" />
                </button>
                <button
                  onClick={handleNext}
                  className="bg-lp-bg-card border border-lp-border w-7 h-7 rounded-full flex items-center justify-center"
                  aria-label="Next offer"
                >
                  <ChevronRight className="w-4 h-4 text-lp-text-muted" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Offers;

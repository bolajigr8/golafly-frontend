"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import CardCarousel from "@/components/shared/CardCarousel";
import { useGetLandingOffers, useGetLandingOfferCategories } from "@/hooks/use-offers";
import type { Offer } from "@/services/offers";
import { useEffect } from "react";

// Card Imports
import { TrialCard } from "./cards/trial-card";
import { MatchdayCard } from "./cards/matchday-card";
import { VenueCard } from "./cards/venue-card";
import { ClubOfferCard } from "./cards/club-offer-card";
import { SportsMarketingOfferCard } from "./cards/marketing-offer-card";

// ─── Main Component ───────────────────────────────────────────
export default function OffersGrid() {
  const { data: categoriesResponse, isLoading: isLoadingCats } = useGetLandingOfferCategories();
  const categories = categoriesResponse || [];
  
  const [activeTabSlug, setActiveTabSlug] = useState<string | null>(null);

  useEffect(() => {
    if (categories.length > 0 && !activeTabSlug) {
       setActiveTabSlug(categories[0].slug);
    }
  }, [categories, activeTabSlug]);

  const { data: offersResponse, isLoading: isLoadingOffers } = useGetLandingOffers(activeTabSlug || "");
  const offersList = Array.isArray(offersResponse) ? offersResponse : ((offersResponse as any)?.data || []);

  const isLoading = isLoadingCats || isLoadingOffers;

  const renderCards = () => {
    if (isLoadingCats && !activeTabSlug) {
       return <div className="col-span-full py-16 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-gold-main" /></div>;
    }

    if (!activeTabSlug) return null;

    if (isLoadingOffers) {
       return <div className="col-span-full py-16 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-gold-main" /></div>;
    }

    if (offersList.length === 0) {
       return <div className="col-span-full text-center py-10 text-lp-text-subtle">No active offers available in this category.</div>
    }

    return offersList.map((offer: Offer) => {
      if (activeTabSlug === "club_offers") return <ClubOfferCard key={offer.id} offer={offer} />;
      if (activeTabSlug === "sports_marketing_offers") return <SportsMarketingOfferCard key={offer.id} offer={offer} />;
      
      const details = (offer.details || {}) as Record<string, any>;
      if (details.features) return <VenueCard key={offer.id} offer={offer} />;
      if (details.competition) return <MatchdayCard key={offer.id} offer={offer} />;
      
      return <TrialCard key={offer.id} offer={offer} />;
    });
  };

  const renderMobileCards = () => {
    if (!activeTabSlug) return null;
    
    return offersList.map((offer: Offer) => {
      let card;
      if (activeTabSlug === "club_offers") card = <ClubOfferCard offer={offer} />;
      else if (activeTabSlug === "sports_marketing_offers") card = <SportsMarketingOfferCard offer={offer} />;
      else {
        const details = (offer.details || {}) as Record<string, any>;
        if (details.features) card = <VenueCard offer={offer} />;
        else if (details.competition) card = <MatchdayCard offer={offer} />;
        else card = <TrialCard offer={offer} />;
      }
      return <div key={offer.id}>{card}</div>;
    });
  };

  return (
    <section className="relative w-full bg-lp-bg transition-colors duration-300 py-[25px] ">
      <div className="w-full container-custom mx-auto px-custom">
        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 lg:gap-3 mb-[32px] lg:mb-[48px] lg:justify-center scrollbar-hide -mx-custom px-custom">
          {categories.map((category: any) => (
            <button
              key={category.id}
              onClick={() => setActiveTabSlug(category.slug)}
              className={`whitespace-nowrap shrink-0 px-5 lg:px-6 py-2.5 lg:py-3 rounded-full text-[13px] lg:text-[14px] font-semibold uppercase tracking-[0.5px] transition-all ${
                activeTabSlug === category.slug
                  ? "bg-brand-gold-main text-brand-green-main shadow-md"
                  : "bg-lp-bg-alt border border-lp-border text-lp-text-subtle hover:border-brand-gold-main hover:text-lp-text-heading"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Offers Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 gap-[20px] lg:gap-[32px]">
          {renderCards()}
        </div>

        {/* Offers Carousel - Mobile */}
        <div className="md:hidden">
          {isLoadingCats && !activeTabSlug ? (
            <div className="py-16 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-gold-main" /></div>
          ) : offersList.length === 0 ? (
            <div className="text-center py-10 text-lp-text-subtle">No active offers available in this category.</div>
          ) : (
            <CardCarousel key={activeTabSlug}>{renderMobileCards()}</CardCarousel>
          )}
        </div>
      </div>
    </section>
  );
}

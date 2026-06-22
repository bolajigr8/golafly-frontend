"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { OffersService } from "@/services/offers";

export function useGetOfferCategoriesLanding() {
  return useQuery({
    queryKey: [QueryKeys.Get_Offer_Categories_Landing],
    queryFn: () => OffersService.getLandingOfferCategories(),
    meta: {
      errCode: QueryErrCodes.OfferCategoriesLanding,
    },
  });
}

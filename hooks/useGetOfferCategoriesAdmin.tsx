"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { OffersService } from "@/services/offers";

export function useGetOfferCategoriesAdmin(enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Offer_Categories_Admin],
    queryFn: () => OffersService.getOfferCategories(),
    enabled,
    meta: {
      errCode: QueryErrCodes.OfferCategoriesAdmin,
    },
  });
}

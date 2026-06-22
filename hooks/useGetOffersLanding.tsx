"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { OffersService } from "@/services/offers";

export function useGetOffersLanding(categorySlug: string, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Offers_Landing, categorySlug],
    queryFn: () => OffersService.getLandingOffers(categorySlug),
    enabled: enabled && !!categorySlug,
    meta: {
      errCode: QueryErrCodes.OffersLanding,
    },
  });
}

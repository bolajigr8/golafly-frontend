"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { OffersService } from "@/services/offers";

export function useGetOffersAdmin(categorySlug?: string, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Offers_Admin, categorySlug ?? "all"],
    queryFn: () => OffersService.getOffers(categorySlug),
    enabled,
    meta: {
      errCode: QueryErrCodes.OffersAdmin,
    },
  });
}

export function useGetOfferById(offerId: number, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Offer_By_Id, offerId],
    queryFn: () => OffersService.getOfferById(offerId),
    enabled: enabled && !!offerId,
    meta: {
      errCode: QueryErrCodes.OfferById,
    },
  });
}

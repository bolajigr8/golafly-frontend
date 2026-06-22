"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { AcademyService } from "@/services/academy";

export function useGetAcademiesAdmin() {
  return useQuery({
    queryKey: [QueryKeys.Get_Academies_Admin],
    queryFn: () => AcademyService.getAcademies(),
    meta: {
      errCode: QueryErrCodes.AcademiesAdmin,
    },
  });
}

export function useGetAcademiesLanding() {
  return useQuery({
    queryKey: [QueryKeys.Get_Academies_Landing],
    queryFn: () => AcademyService.getLandingAcademies(),
    meta: {
      errCode: QueryErrCodes.AcademiesLanding,
    },
  });
}

export function useGetAcademyById(id: number, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Academy_By_Id, id],
    queryFn: () => AcademyService.getAcademyById(id),
    enabled: enabled && !!id,
    meta: {
      errCode: QueryErrCodes.AcademyById,
    },
  });
}

// Note: Assuming there might be a general list of entries or it's implicitly handled.
// For now, if we need to list registrations for the dashboard:
export function useGetAcademyEntriesAdmin() {
  return useQuery({
    queryKey: [QueryKeys.Get_Academy_Entries_Admin],
    queryFn: async () => {
      // If there's no direct "get all entries" endpoint, we might fetch academies 
      // and their entries if the list includes them, or assume a future endpoint.
      // For now, returning empty to be safe or checking if there's a collective endpoint.
      // Based on Postman, there's no general list, but I'll implement the hook for when it's available.
      return { success: true, message: "Retrieved", data: [] }; 
    },
    meta: {
      errCode: QueryErrCodes.AcademyEntriesAdmin,
    },
  });
}

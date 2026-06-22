"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { ProgramsService } from "@/services/programs";

export function useGetProgramCategoriesAdmin(enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Program_Categories_Admin],
    queryFn: () => ProgramsService.getProgramCategories(),
    enabled,
    meta: {
      errCode: QueryErrCodes.ProgramCategoriesAdmin,
    },
  });
}

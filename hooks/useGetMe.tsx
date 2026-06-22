"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import { AuthService } from "@/services/auth";
import { useStore } from "@/store/user-store";

export function useGetMe(enabled = true) {
  const { syncAdminUser } = useStore();

  const query = useQuery({
    queryKey: [QueryKeys.Get_Admin_Me],
    queryFn: () => AuthService.getAdminMe(),
    enabled,
    meta: {
      errCode: QueryErrCodes.AdminMe,
    },
  });

  useEffect(() => {
    const admin = query.data?.data?.admin;
    if (admin) {
      syncAdminUser(admin);
    }
  }, [query.data, syncAdminUser]);

  return query;
}

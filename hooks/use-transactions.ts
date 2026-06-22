"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryKeys, QueryErrCodes } from "@/models/query";
import { TransactionsService } from "@/services/transactions";

export function useGetTransactions(enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Transactions],
    queryFn: () => TransactionsService.getTransactions(),
    enabled,
    meta: {
      errCode: QueryErrCodes.Transactions,
    },
  });
}

export function useGetTransactionById(id: number, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Transaction_By_Id, id],
    queryFn: () => TransactionsService.getTransactionById(id),
    enabled: enabled && !!id,
    meta: {
      errCode: QueryErrCodes.TransactionById,
    },
  });
}

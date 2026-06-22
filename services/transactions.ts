import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export interface TransactionPaidForProgram {
  id: number;
  title: string;
  slug: string;
  location: string;
  price_from: string;
  price_currency: string;
  status: boolean;
  program_category: {
    id: number;
    name: string;
    slug: string;
  };
  program_subcategory: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface TransactionPaidForAcademy {
  id: number;
  name: string;
  slug: string;
  city: string;
  country_name: string;
  country_code: string;
  price_from: string;
  price_currency: string;
  status: boolean;
}

export interface TransactionPaidFor {
  type: "program" | "academy" | "offer";
  program: TransactionPaidForProgram | null;
  academy: TransactionPaidForAcademy | null;
  offer: unknown | null;
}

export interface Transaction {
  id: number;
  product_type: "program" | "academy" | "offer";
  program_id: number | null;
  program_category_id: number | null;
  program_subcategory_id: number | null;
  academy_id: number | null;
  offer_id: number | null;
  offer_category_id: number | null;
  full_name: string;
  email: string;
  phone: string;
  country: string | null;
  guests: number | null;
  age: number | null;
  preferred_position: string | null;
  amount_minor: number;
  amount: string;
  currency: string;
  payment_method: string;
  payment_status: "paid" | "pending" | "failed" | "cancelled";
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  metadata: unknown | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
  paid_for: TransactionPaidFor;
}

export type TransactionsResponse = ApiResponse<Transaction[]>;
export type TransactionResponse = ApiResponse<Transaction>;

export class TransactionsService {
  public static async getTransactions(): Promise<TransactionsResponse> {
    const response = await axiosInstance.get<TransactionsResponse>(
      "/v1/transactions",
      {
        headers: { Accept: "application/json" },
      },
    );
    return response.data;
  }

  public static async getTransactionById(
    id: number,
  ): Promise<TransactionResponse> {
    const response = await axiosInstance.get<TransactionResponse>(
      `/v1/transactions/${id}`,
      {
        headers: { Accept: "application/json" },
      },
    );
    return response.data;
  }
}

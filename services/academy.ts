import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export interface AcademyImage {
  id: number;
  url: string;
  sort_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface Academy {
  id: number;
  name: string;
  slug: string;
  description:
    | string
    | {
        html?: string;
      }
    | null;
  city: string;
  country_name: string;
  country_code: string;
  duration_label: string;
  age_min: number;
  age_max: number;
  price_from: string;
  price_currency: string;
  features: string[] | string;
  has_accommodation: boolean;
  accepts_all_ages: boolean;
  terms_and_conditions: string | null;
  status: boolean;
  primary_image_url: string | null;
  header_image_url: string | null;
  images: AcademyImage[];
  created_at: string;
  updated_at: string;
}

export interface UpdateAcademyPayload extends Partial<Omit<Academy, "id" | "images" | "created_at" | "updated_at">> {}

export interface AcademyCheckoutPayload {
  full_name: string;
  email: string;
  phone: string;
  age: number;
  preferred_position: string;
}

export interface AcademyApplyPayload extends AcademyCheckoutPayload {}

export interface AcademyEntry {
  id: number;
  academy_id: number;
  full_name: string;
  email: string;
  phone: string;
  age: number;
  preferred_position: string;
  amount_minor: number;
  currency: string;
  payment_status: string;
  paid_at: string | null;
  created_at: string;
  academy?: Academy;
}

export interface CheckoutResponse {
  checkout_url: string;
  session_id: string;
  entry_id: number;
}

export type AcademiesResponse = ApiResponse<Academy[]>;
export type AcademyResponse = ApiResponse<Academy>;
export type AcademyEntryResponse = ApiResponse<AcademyEntry>;
export type CheckoutApiResponse = ApiResponse<CheckoutResponse>;

export class AcademyService {
  public static async getAcademies(): Promise<AcademiesResponse> {
    const response = await axiosInstance.get<AcademiesResponse>("/v1/academies", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async createAcademy(payload: FormData): Promise<AcademyResponse> {
    const response = await axiosInstance.post<AcademyResponse>("/v1/academies", payload, {
      headers: { 
        Accept: "application/json",
        "Content-Type": "multipart/form-data" 
      },
    });
    return response.data;
  }

  public static async updateAcademy(
    id: number,
    payload: UpdateAcademyPayload | FormData
  ): Promise<AcademyResponse> {
    const response = await axiosInstance.post<AcademyResponse>(
      `/v1/academies/${id}`,
      payload,
      {
        headers: {
          Accept: "application/json",
          ...(payload instanceof FormData
            ? { "Content-Type": "multipart/form-data" }
            : {}),
        },
      }
    );
    return response.data;
  }

  public static async deleteAcademy(id: number): Promise<ApiResponse<null>> {
    const response = await axiosInstance.delete<ApiResponse<null>>(`/v1/academies/${id}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async getLandingAcademies(): Promise<AcademiesResponse> {
    const response = await axiosInstance.get<AcademiesResponse>("/v1/academies/landing/page", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async getAcademyById(id: number): Promise<AcademyResponse> {
    const response = await axiosInstance.get<AcademyResponse>(`/v1/academies/${id}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async checkout(id: number, payload: AcademyCheckoutPayload): Promise<CheckoutApiResponse> {
    const response = await axiosInstance.post<CheckoutApiResponse>(`/v1/academies/${id}/entry/checkout`, payload, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async apply(id: number, payload: AcademyApplyPayload): Promise<AcademyEntryResponse> {
    const response = await axiosInstance.post<AcademyEntryResponse>(`/v1/academies/${id}/entry/apply`, payload, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async getEntryBySession(sessionId: string): Promise<AcademyEntryResponse> {
    const response = await axiosInstance.get<AcademyEntryResponse>(`/v1/academies/entry/by-checkout-session/${sessionId}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }
}

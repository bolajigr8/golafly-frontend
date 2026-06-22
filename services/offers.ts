import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export interface OfferCategory {
  id: number;
  name: string;
  slug: string;
  status: boolean;
  created_at: string;
  updated_at: string;
}

export interface Offer {
  id: number;
  offer_category_id: number;
  category_slug: string;
  title: string;
  slug: string;
  description:
    | string
    | {
        html?: string;
      }
    | null;
  badges: string[] | null;
  season_label: string | null;
  country_code: string | null;
  price_from: string | null;
  price_currency: string;
  hero_image: string | null;
  icon_image: string | null;
  deadline: string;
  details: Record<string, unknown> | null;
  status: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateOfferPayload {
  offer_category_id: number;
  category_slug: string;
  title: string;
  slug: string;
  description?: string;
  badges?: string[];
  season_label?: string;
  country_code?: string;
  price_from?: string;
  price_currency: string;
  icon_image?: string;
  hero_image?: string;
  deadline: string;
  details?: Record<string, unknown>;
  status: boolean;
}

export type UpdateOfferPayload = Partial<CreateOfferPayload>;

export interface UploadOfferImageResponse {
  url: string;
}

export type OfferCategoriesResponse = ApiResponse<OfferCategory[]>;
export type OffersResponse = ApiResponse<Offer[]>;
export type OfferResponse = ApiResponse<Offer>;

export class OffersService {
  public static async getLandingOfferCategories(): Promise<OfferCategoriesResponse> {
    const response = await axiosInstance.get<OfferCategoriesResponse>("/v1/offer-categories/landing/page", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async getLandingOffers(categorySlug: string): Promise<OffersResponse> {
    const response = await axiosInstance.get<OffersResponse>("/v1/offers/landing/page", {
      headers: { Accept: "application/json" },
      params: { category_slug: categorySlug },
    });
    return response.data;
  }

  public static async getOfferCategories(): Promise<OfferCategoriesResponse> {
    const response = await axiosInstance.get<OfferCategoriesResponse>("/v1/offer-categories", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async getOffers(categorySlug?: string): Promise<OffersResponse> {
    const response = await axiosInstance.get<OffersResponse>("/v1/offers", {
      headers: { Accept: "application/json" },
      params: categorySlug ? { category_slug: categorySlug } : undefined,
    });
    return response.data;
  }

  public static async getOfferById(offerId: number): Promise<OfferResponse> {
    const response = await axiosInstance.get<OfferResponse>(`/v1/offers/${offerId}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async toggleOfferCategoryStatus(id: number): Promise<ApiResponse<OfferCategory>> {
    const response = await axiosInstance.patch<ApiResponse<OfferCategory>>(`/v1/offer-categories/${id}/toggle-status`, {}, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async createOffer(payload: CreateOfferPayload): Promise<OfferResponse> {
    const response = await axiosInstance.post<OfferResponse>("/v1/offers", payload, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async updateOffer(id: number, payload: UpdateOfferPayload): Promise<OfferResponse> {
    const response = await axiosInstance.patch<OfferResponse>(`/v1/offers/${id}`, payload, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async deleteOffer(id: number): Promise<ApiResponse<null>> {
    const response = await axiosInstance.delete<ApiResponse<null>>(`/v1/offers/${id}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async uploadOfferImage(id: number, formData: FormData): Promise<ApiResponse<UploadOfferImageResponse>> {
    const response = await axiosInstance.post<ApiResponse<UploadOfferImageResponse>>(`/v1/offers/${id}/upload`, formData, {
      headers: { 
        Accept: "application/json",
        "Content-Type": "multipart/form-data" 
      },
    });
    return response.data;
  }
}

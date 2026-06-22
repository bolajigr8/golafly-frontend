import axiosInstance from "@/services/axios-instance";

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface AdminLoginData {
  admin: AdminUser;
  token: string;
  expires_in: number;
}

export interface UpdateAdminProfileRequest {
  name: string;
  email: string;
}

export interface UpdateAdminPasswordRequest {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export type AdminLoginResponse = ApiResponse<AdminLoginData>;
export type AdminMeResponse = ApiResponse<{ admin: AdminUser }>;
export type RefreshResponse = ApiResponse<{ token: string; expires_in: number }>;
export type LogoutResponse = ApiResponse<null>;
export type UpdateProfileResponse = ApiResponse<{ admin: AdminUser }>;
export type UpdatePasswordResponse = ApiResponse<{ admin: AdminUser }>;

export class AuthService {
  public static async adminLogin(payload: AdminLoginRequest): Promise<AdminLoginResponse> {
    const response = await axiosInstance.post<AdminLoginResponse>("/v1/auth/admin/login", payload, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async getAdminMe(): Promise<AdminMeResponse> {
    const response = await axiosInstance.get<AdminMeResponse>("/v1/auth/admin/me", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async refreshToken(): Promise<RefreshResponse> {
    const response = await axiosInstance.post<RefreshResponse>(
      "/v1/auth/refresh",
      {},
      { headers: { Accept: "application/json" } },
    );
    return response.data;
  }

  public static async logout(): Promise<LogoutResponse> {
    const response = await axiosInstance.post<LogoutResponse>(
      "/v1/auth/logout",
      {},
      { headers: { Accept: "application/json" } },
    );
    return response.data;
  }

  public static async updateAdminProfile(payload: UpdateAdminProfileRequest): Promise<UpdateProfileResponse> {
    const response = await axiosInstance.patch<UpdateProfileResponse>(
      "/v1/auth/admin/profile",
      payload,
      { headers: { Accept: "application/json" } },
    );
    return response.data;
  }

  public static async updateAdminPassword(payload: UpdateAdminPasswordRequest): Promise<UpdatePasswordResponse> {
    const response = await axiosInstance.patch<UpdatePasswordResponse>(
      "/v1/auth/admin/password",
      payload,
      { headers: { Accept: "application/json" } },
    );
    return response.data;
  }
}

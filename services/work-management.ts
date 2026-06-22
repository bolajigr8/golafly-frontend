import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export interface VacationDay {
  id: number;
  organization_id: number;
  employee_id: number;
  employee_name: string;
  vacation_start_date: string;
  vacation_end_date: string | null;
  comments: string | null;
  status: boolean;
  created_at: string;
  updated_at: string;
}

export interface GetVacationDaysParams {
  organization_id: number;
  search?: string;
  vacation_start_date?: string;
  vacation_end_date?: string;
  employee?: (string | number)[];
  page?: number;
  limit?: number;
}

export interface VacationDaysResponse extends ApiResponse<VacationDay[]> {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export class WorkManagementService {
  public static async getVacationDays(
    params: GetVacationDaysParams,
  ): Promise<VacationDaysResponse> {
    const response = await axiosInstance.get<VacationDaysResponse>(
      "/v1/work-management/vacation",
      {
        params,
        headers: { Accept: "application/json" },
      },
    );
    return response.data;
  }

  public static async deleteVacationDay(id: number): Promise<ApiResponse<null>> {
    const response = await axiosInstance.delete<ApiResponse<null>>(
      `/v1/work-management/vacation/${id}`,
      {
        headers: { Accept: "application/json" },
      },
    );
    return response.data;
  }

  public static async createVacationDay(
    payload: Partial<VacationDay>,
  ): Promise<ApiResponse<VacationDay>> {
    const response = await axiosInstance.post<ApiResponse<VacationDay>>(
      "/v1/work-management/vacation",
      payload,
      {
        headers: { Accept: "application/json" },
      },
    );
    return response.data;
  }

  public static async updateVacationDay(
    id: number,
    payload: Partial<VacationDay>,
  ): Promise<ApiResponse<VacationDay>> {
    const response = await axiosInstance.patch<ApiResponse<VacationDay>>(
      `/v1/work-management/vacation/${id}`,
      payload,
      {
        headers: { Accept: "application/json" },
      },
    );
    return response.data;
  }
}

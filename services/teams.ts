import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTeamMemberPayload {
  name: string;
  email: string;
  role: string;
  password: string;
  password_confirmation: string;
}

export interface UpdateTeamMemberPayload {
  name?: string;
  email?: string;
  role?: string;
  password?: string;
  password_confirmation?: string;
}

export class TeamsService {
  public static async listMembers(): Promise<ApiResponse<TeamMember[]>> {
    const response = await axiosInstance.get<ApiResponse<TeamMember[]>>("/v1/teams", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async addMember(
    payload: CreateTeamMemberPayload,
  ): Promise<ApiResponse<TeamMember>> {
    const response = await axiosInstance.post<ApiResponse<TeamMember>>(
      "/v1/teams",
      payload,
      { headers: { Accept: "application/json" } },
    );
    return response.data;
  }

  public static async viewMember(id: number): Promise<ApiResponse<TeamMember>> {
    const response = await axiosInstance.get<ApiResponse<TeamMember>>(`/v1/teams/${id}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }

  public static async updateMember(
    id: number,
    payload: UpdateTeamMemberPayload,
  ): Promise<ApiResponse<TeamMember>> {
    const response = await axiosInstance.patch<ApiResponse<TeamMember>>(
      `/v1/teams/${id}`,
      payload,
      { headers: { Accept: "application/json" } },
    );
    return response.data;
  }

  public static async deleteMember(id: number): Promise<ApiResponse<null>> {
    const response = await axiosInstance.delete<ApiResponse<null>>(`/v1/teams/${id}`, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  }
}

import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export type ProgramApplicantsResponse = ApiResponse<null>;

export class ProgramApplicantsService {
  public static async createApplicant(formData: FormData): Promise<ProgramApplicantsResponse> {
    const response = await axiosInstance.post<ProgramApplicantsResponse>(
      "/v1/program/applicants",
      formData,
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  }
}


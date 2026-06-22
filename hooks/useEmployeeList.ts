import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/services/axios-instance";
import type { ApiResponse } from "@/services/auth";

export interface EmployeeForFilter {
  id: number;
  name: string;
}

export const useEmployeeListForFilter = (organizationId: number) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["employees-filter", organizationId],
    queryFn: async () => {
      // Stubbing the endpoint based on common patterns
      const response = await axiosInstance.get<ApiResponse<EmployeeForFilter[]>>(
        `/v1/organizations/${organizationId}/employees/filter`
      );
      return response.data;
    },
    enabled: !!organizationId,
  });

  return {
    employees: data?.data || [],
    isLoading,
    error,
  };
};

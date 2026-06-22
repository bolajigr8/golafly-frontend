import { useQuery } from "@tanstack/react-query";
import { WorkManagementService, GetVacationDaysParams } from "@/services/work-management";

export const useGetVacationDays = (params: GetVacationDaysParams) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["vacation-days", params],
    queryFn: () => WorkManagementService.getVacationDays(params),
  });

  return {
    vacationDays: data?.data || [],
    total: data?.total || 0,
    isLoading,
    isFetching,
    error,
    refetch,
    per_page: data?.per_page,
    currentPage: data?.current_page,
    lastPage: data?.last_page,
  };
};

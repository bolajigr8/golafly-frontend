import { useQuery } from "@tanstack/react-query";
import { ApplicationsService } from "@/services/applications";

export function useGetApplications(categorySlug?: string) {
  return useQuery({
    queryKey: ["applications", categorySlug],
    queryFn: async () => {
      const response = await ApplicationsService.getApplications(categorySlug);
      return response.data;
    },
  });
}

export function useGetApplicationById(id: number) {
  return useQuery({
    queryKey: ["applications", id],
    queryFn: async () => {
      if (!id) return null;
      const response = await ApplicationsService.getApplicationById(id);
      return response.data;
    },
    enabled: !!id,
  });
}

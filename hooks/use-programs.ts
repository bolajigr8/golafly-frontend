import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ProgramsService } from "@/services/programs";

export function useGetProgramCategories() {
  return useQuery({
    queryKey: ["program-categories"],
    queryFn: async () => {
      const response = await ProgramsService.getProgramCategories();
      return response.data; // Array of ProgramCategory
    },
  });
}

export function useGetSubcategoriesByCategory(categoryId: number) {
  return useQuery({
    queryKey: ["program-subcategories", categoryId],
    queryFn: async () => {
      const response =
        await ProgramsService.getSubcategoriesByCategory(categoryId);
      return response.data; // { category: ProgramCategory, subcategories: ProgramSubcategory[] }
    },
    enabled: !!categoryId,
  });
}

export function useGetProgramsBySubcategory(subcategoryId: number) {
  return useQuery({
    queryKey: ["programs-by-subcategory", subcategoryId],
    queryFn: async () => {
      const response =
        await ProgramsService.getProgramsBySubcategory(subcategoryId);
      return response.data; // Array of Program
    },
    enabled: !!subcategoryId,
  });
}

export function useGetProgramById(programId: number) {
  return useQuery({
    queryKey: ["program", programId],
    queryFn: async () => {
      const response = await ProgramsService.getProgramById(programId);
      return response.data; // Program
    },
    enabled: !!programId,
  });
}

export function useGetPrograms() {
  return useQuery({
    queryKey: ["programs"],
    queryFn: async () => {
      const response = await ProgramsService.getPrograms();
      return response.data; // Array of Program
    },
  });
}

// --- Scouting Partner Applications Hooks ---

export function useCreateScoutingPartnerApplication() {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await ProgramsService.createScoutingPartnerApplication(formData);
      return response;
    },
  });
}

export function useGetScoutingPartnerApplications() {
  return useQuery({
    queryKey: ["scouting-partner-applications"],
    queryFn: async () => {
      const response = await ProgramsService.getScoutingPartnerApplications();
      return response.data;
    },
  });
}

export function useGetScoutingPartnerApplicationById(id: number) {
  return useQuery({
    queryKey: ["scouting-partner-application", id],
    queryFn: async () => {
      const response = await ProgramsService.getScoutingPartnerApplicationById(id);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useUpdateScoutingPartnerApplicationStatus() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const response = await ProgramsService.updateScoutingPartnerApplicationStatus(id, status);
      return response.data;
    },
    onSuccess: (_, variables) => {
      // Invalidate the specific application and the list
      queryClient.invalidateQueries({
        queryKey: ["scouting-partner-application", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["scouting-partner-applications"],
      });
    },
  });
}

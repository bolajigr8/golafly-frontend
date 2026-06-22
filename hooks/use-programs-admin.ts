"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QueryErrCodes, QueryKeys } from "@/models/query";
import {
  ProgramsService,
  CreateProgramPayload,
  UpdateProgramPayload,
  CreateCategoryPayload,
  UpdateCategoryPayload,
  CreateSubcategoryPayload,
  UpdateSubcategoryPayload,
} from "@/services/programs";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-utils";

// Queries
export function useGetProgramCategoriesAdmin(enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Program_Categories_Admin],
    queryFn: () => ProgramsService.getProgramCategories(),
    enabled,
    meta: {
      errCode: QueryErrCodes.ProgramCategoriesAdmin,
    },
  });
}

export function useGetProgramSubcategoriesAdmin(
  categoryId: number,
  enabled = true,
) {
  return useQuery({
    queryKey: [QueryKeys.Get_Program_Subcategories_Admin, categoryId],
    queryFn: () => ProgramsService.getSubcategoriesByCategory(categoryId),
    enabled: enabled && !!categoryId,
    meta: {
      errCode: QueryErrCodes.ProgramSubcategoriesAdmin,
    },
  });
}

export function useGetProgramsAdmin(subcategoryId?: number, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Programs_Admin, subcategoryId],
    queryFn: () =>
      subcategoryId
        ? ProgramsService.getProgramsBySubcategory(subcategoryId)
        : ProgramsService.getPrograms(),
    enabled,
    meta: {
      errCode: QueryErrCodes.ProgramsAdmin,
    },
  });
}

export function useGetProgramByIdAdmin(id: number, enabled = true) {
  return useQuery({
    queryKey: [QueryKeys.Get_Program_By_Id_Admin, id],
    queryFn: () => ProgramsService.getProgramById(id),
    enabled: enabled && !!id,
    meta: {
      errCode: QueryErrCodes.ProgramByIdAdmin,
    },
  });
}

// Mutations
export function useProgramMutations() {
  const queryClient = useQueryClient();

  const createCategory = useMutation({
    mutationFn: (payload: CreateCategoryPayload) =>
      ProgramsService.createCategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Program_Categories_Admin],
      });
      toast.success("Category created successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to create category"));
    },
  });

  const updateCategory = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateCategoryPayload;
    }) => ProgramsService.updateCategory(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Program_Categories_Admin],
      });
      toast.success("Category updated successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to update category"));
    },
  });

  const createSubcategory = useMutation({
    mutationFn: (payload: CreateSubcategoryPayload) =>
      ProgramsService.createSubcategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Program_Subcategories_Admin],
      });
      toast.success("Subcategory created successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to create subcategory"));
    },
  });

  const updateSubcategory = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateSubcategoryPayload;
    }) => ProgramsService.updateSubcategory(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Program_Subcategories_Admin],
      });
      toast.success("Subcategory updated successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to update subcategory"));
    },
  });

  const toggleCategoryStatus = useMutation({
    mutationFn: (id: number) => ProgramsService.toggleProgramCategoryStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Program_Categories_Admin],
      });
      toast.success("Category status updated");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to toggle category status"));
    },
  });

  const createProgram = useMutation({
    mutationFn: (payload: CreateProgramPayload) =>
      ProgramsService.createProgram(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Programs_Admin],
      });
      toast.success("Program created successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to create program"));
    },
  });

  const updateProgram = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateProgramPayload;
    }) => ProgramsService.updateProgram(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Programs_Admin],
      });
      toast.success("Program updated successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to update program"));
    },
  });

  const deleteProgram = useMutation({
    mutationFn: (id: number) => ProgramsService.deleteProgram(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Programs_Admin],
      });
      toast.success("Program deleted successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to delete program"));
    },
  });

  const uploadBrochure = useMutation({
    mutationFn: ({ id, formData }: { id: number; formData: FormData }) =>
      ProgramsService.uploadProgramBrochure(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Programs_Admin],
      });
      toast.success("Brochure uploaded successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to upload brochure"));
    },
  });

  const sendBrochure = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: { full_name: string; email: string };
    }) => ProgramsService.sendProgramBrochure(id, payload),
    onSuccess: () => {
      toast.success("Brochure sent successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to send brochure"));
    },
  });

  return {
    createCategory,
    updateCategory,
    createSubcategory,
    updateSubcategory,
    toggleCategoryStatus,
    createProgram,
    updateProgram,
    deleteProgram,
    uploadBrochure,
    sendBrochure,
  };
}

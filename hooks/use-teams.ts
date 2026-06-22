import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TeamsService, type CreateTeamMemberPayload, type UpdateTeamMemberPayload } from "@/services/teams";
import { toast } from "sonner";

const TEAMS_QUERY_KEY = ["teams-admin"];

export function useListTeamMembers() {
  return useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: async () => {
      const response = await TeamsService.listMembers();
      return response.data;
    },
  });
}

export function useViewTeamMember(id: number | null) {
  return useQuery({
    queryKey: [...TEAMS_QUERY_KEY, "member", id],
    queryFn: async () => {
      if (!id) return null;
      const response = await TeamsService.viewMember(id);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useTeamMutations() {
  const queryClient = useQueryClient();

  const addMember = useMutation({
    mutationFn: async (payload: CreateTeamMemberPayload) => {
      const response = await TeamsService.addMember(payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Team member added successfully");
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to add team member");
    },
  });

  const updateMember = useMutation({
    mutationFn: async ({ id, payload }: { id: number; payload: UpdateTeamMemberPayload }) => {
      const response = await TeamsService.updateMember(id, payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Team member updated successfully");
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update team member");
    },
  });

  const deleteMember = useMutation({
    mutationFn: async (id: number) => {
      const response = await TeamsService.deleteMember(id);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Team member deleted successfully");
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete team member");
    },
  });

  return { addMember, updateMember, deleteMember };
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPlayers, deletePlayer, updatePlayerAssessment,
  type PlayerAssessmentPayload,
} from "@/services/players";

export function useGetPlayers() {
  return useQuery({
    queryKey: ["players"],
    queryFn: getPlayers,
  });
}

export function useDeletePlayer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deletePlayer(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["players"] });
    },
  });
}

export function useUpdatePlayerAssessment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: PlayerAssessmentPayload }) =>
      updatePlayerAssessment(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["players"] });
    },
  });
}

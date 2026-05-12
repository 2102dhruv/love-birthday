import { createActor } from "@/backend";
import type { FinaleContent, MemoryScene } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useMemories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MemoryScene[]>({
    queryKey: ["memories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMemories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFinaleMessage() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FinaleContent>({
    queryKey: ["finale"],
    queryFn: async () => {
      if (!actor)
        return {
          loveLetter:
            "To my dearest love, every moment with you is a gift I cherish endlessly. Happy Birthday, my darling. ❤️",
        };
      return actor.getFinaleMessage();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCheckPassword() {
  const { actor } = useActor(createActor);
  return useMutation<boolean, Error, string>({
    mutationFn: async (password: string) => {
      if (!actor) return password === "Dodo";
      return actor.checkAdminPassword(password);
    },
  });
}

export function useUpdateCaption() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sceneId,
      caption,
      password,
    }: {
      sceneId: bigint;
      caption: string;
      password: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateMemoryCaption(sceneId, caption, password);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["memories"] }),
  });
}

export function useUpdateFinale() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      loveLetter,
      password,
    }: {
      loveLetter: string;
      password: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateFinaleMessage(loveLetter, password);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["finale"] }),
  });
}

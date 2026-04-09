import { createActor } from "@/backend";
import type { QuoteRequest, QuoteRequestInput } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useSubmitQuote() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<QuoteRequest, Error, QuoteRequestInput>({
    mutationFn: async (input: QuoteRequestInput) => {
      if (!actor) throw new Error("Backend not available");
      return actor.submitQuoteRequest(input) as Promise<QuoteRequest>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
    meta: { actorReady: !isFetching },
  });
}

export function useGetQuotes() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<QuoteRequest[]>({
    queryKey: ["quotes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuoteRequests() as Promise<QuoteRequest[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetQuote(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<QuoteRequest | null>({
    queryKey: ["quote", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getQuoteRequest(id) as Promise<QuoteRequest | null>;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

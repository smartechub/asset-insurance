import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertClaim, type Claim } from "@shared/schema";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

// ============================================
// CLAIMS HOOKS
// ============================================

export function useClaims() {
  return useQuery({
    queryKey: [api.claims.list.path],
    queryFn: async () => {
      const res = await fetch(api.claims.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch claims");
      const data = await res.json();
      return api.claims.list.responses[200].parse(data);
    },
  });
}

export function useClaim(id: number) {
  return useQuery({
    queryKey: [api.claims.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.claims.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch claim");
      const data = await res.json();
      return api.claims.get.responses[200].parse(data);
    },
    enabled: !!id,
  });
}

export function useCreateClaim() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertClaim) => {
      // Coerce numeric strings to numbers before sending if needed by schema, 
      // but zod schema usually handles types. We ensure types match InsertClaim.
      const res = await fetch(api.claims.create.path, {
        method: api.claims.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json();
          const parsedError = api.claims.create.responses[400].parse(errorData);
          throw new Error(parsedError.message);
        }
        throw new Error("Failed to create claim");
      }
      
      const responseData = await res.json();
      return api.claims.create.responses[201].parse(responseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.claims.list.path] });
      toast({
        title: "Claim Created",
        description: "The insurance claim has been successfully filed.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateClaim() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertClaim> }) => {
      const url = buildUrl(api.claims.update.path, { id });
      const res = await fetch(url, {
        method: api.claims.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to update claim");
      }
      
      const responseData = await res.json();
      return api.claims.update.responses[200].parse(responseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.claims.list.path] });
      toast({
        title: "Claim Updated",
        description: "The claim details have been updated.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

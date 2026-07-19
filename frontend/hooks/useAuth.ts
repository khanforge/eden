"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/auth/auth.services";
import { LoginPayload } from "@/utils/types/auth.types";
import { useQuery } from "@tanstack/react-query";

export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: LoginPayload) => AuthService.login(payload),
    onSuccess: () => {
      router.push("/dashboard");
    },
  });
}

export function useLogout() {
  const router = useRouter();

  return () => {
    AuthService.logout();
    router.push("/login");
  };
} 
export function useCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: AuthService.getCurrentUser,
    retry: false,
    staleTime: 60_000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}
"use client";

import { useCurrentUser } from "@/hooks/useAuth";

export function usePermissions() {
  const { data: user } = useCurrentUser();

  const hasPermission = (permission: string): boolean => {
    return user?.permissions.includes(permission) ?? false;
  };

  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some((p) => hasPermission(p));
  };

  return { permissions: user?.permissions ?? [], hasPermission, hasAnyPermission };
}
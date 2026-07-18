"use client";

import { useQuery } from "@tanstack/react-query";
import { GroupService } from "@/services/GroupsService";

export function useGroups() {
  return useQuery({
    queryKey: ["groups"],
    queryFn: GroupService.list,
    staleTime: 5 * 60 * 1000,
  });
}
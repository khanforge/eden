import { DashboardService } from "@/services/DashboardService";
import { useQuery } from "@tanstack/react-query";


export function useDashboardStat() {
  return useQuery({
    queryKey: ["dashboardStat"],
    queryFn: DashboardService.stat,
    retry: false,
  });
}
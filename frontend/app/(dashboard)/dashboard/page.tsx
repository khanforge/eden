"use client";

import { Users, UserCheck, UserX } from "lucide-react";
import { useCurrentUser } from "@/hooks/useAuth";
import { useEmployees } from "@/hooks/useEmployees";
import { Card } from "@/components/ui/Card";
import { Loader } from "@/components/ui/Loader";
import { useDashboardStat } from "@/hooks/useDashboard";

export default function DashboardPage() {
  const { data: user } = useCurrentUser();
  const { data, isLoading } = useEmployees({ page: 1, limit: 1000 });
  const {data:stats} = useDashboardStat()
  console.log("stats total ",stats?.total);
  console.log("stats active ",stats?.totalActive);
  console.log("stats deleted ",stats?.deleted);

  const total = stats?.total ?? 0;
  const active = stats?.totalActive ?? 0;
  const deleted = stats?.deleted ?? 0;
  const inactive = total - active;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">
          Welcome back{user ? `, ${user.firstName} ${user.lastName}` : ""}
        </h1>
        <p className="mt-1 text-sm text-gray-500">Here&apos;s a quick overview of your team.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card label="Total Employees" value={total} icon={Users} />
          <Card label="Active" value={active} icon={UserCheck} />
          <Card label="Inactive" value={inactive} icon={UserX} />
          <Card label="deleted" value={deleted} icon={UserX} />
        </div>
      )}
    </div>
  );
}
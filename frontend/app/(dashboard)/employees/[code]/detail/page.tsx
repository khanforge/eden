"use client";

import { useParams, useRouter } from "next/navigation";
import { useEmployee } from "@/hooks/useEmployees";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Loader } from "@/components/ui/Loader";
import { GroupAssignment } from "@/components/forms/GroupAssignment";
import { usePermissions } from "@/hooks/usePermissions";

export default function EmployeeDetailPage() {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();

  const {hasPermission} = usePermissions();

  const { data: employee, isLoading, isError } = useEmployee(code);

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader />
      </div>
    );
  }

  if (isError || !employee) {
    return <p className="text-sm text-gray-500">Employee not found.</p>;
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">{`${employee.firstName} ${employee.lastName}`}</h1>
        <Button variant="secondary" onClick={() => router.push(`/employees/${code}/edit`)}>
          Edit
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 rounded-lg border border-gray-200 bg-white p-6">
        <DetailField label="Employee Code" value={employee.employeeCode} />
        <DetailField label="Email" value={employee.email} />
        <DetailField label="Designation" value={employee.designation} />
        <DetailField label="Department" value={employee.department} />
        <div>
          <p className="mb-1 text-xs font-medium uppercase text-gray-500">Status</p>
          <Badge status={employee.status} />
        </div>
      </div>

      {
        hasPermission("dashboard.view") && (
          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-sm font-semibold text-gray-900">Group Assignment</h2>
            <GroupAssignment employeeCode={code} currentGroups={
                  (employee.groups as unknown as { _id: string }[]).map(group => group._id)
                }
            />
          </div>
        )
      }
      
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase text-gray-500">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}
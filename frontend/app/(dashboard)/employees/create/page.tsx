"use client";

import { useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/forms/EmployeeForm";
import { useCreateEmployee } from "@/hooks/useEmployees";

export default function CreateEmployeePage() {
  const router = useRouter();
  const { mutate, isPending, isError, error } = useCreateEmployee();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-gray-900">Add Employee</h1>

      <EmployeeForm
        isSubmitting={isPending}
        submitLabel="Create Employee"
        onSubmit={(values) =>
          mutate(values, {
            onSuccess: () => router.push("/employees"),
          })
        }
      />

      {isError && (
        <p className="text-sm text-red-600">
          {(error as Error)?.message ?? "Failed to create employee"}
        </p>
      )}
    </div>
  );
}
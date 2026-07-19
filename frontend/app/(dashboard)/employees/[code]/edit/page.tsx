"use client";

import { useParams, useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/forms/EmployeeForm";
import { useEmployee, useUpdateEmployee } from "@/hooks/useEmployees";
import { Loader } from "@/components/ui/Loader";

export default function EditEmployeePage() {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();

  const { data: employee, isLoading } = useEmployee(code);
  const { mutate, isPending, isError, error } = useUpdateEmployee(code);

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader />
      </div>
    );
  }

  if (!employee) {
    return <p className="text-sm text-gray-500">Employee not found.</p>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-gray-900">Edit Employee</h1>

      <EmployeeForm
        mode="edit"
        defaultValues={{
          firstName: employee.firstName,
          lastName: employee.lastName,
          email: employee.email,
          phone: employee.phone,
          designation: employee.designation,
          department: employee.department,
          salary: employee.salary,
          joiningDate: employee.joiningDate?.split("T")[0],
          status: employee.status,
        }}
        isSubmitting={isPending}
        submitLabel="Save Changes"
        onSubmit={(values) =>
          mutate(values, {
            onSuccess: () => router.push(`/employees/${code}/detail`),
          })
        }
      />

      {isError && (
        <p className="text-sm text-red-600">
          {(error as Error)?.message ?? "Failed to update employee"}
        </p>
      )}
    </div>
  );
}
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CreateEmployeePayload } from "@/utils/types/employee";
import { FormField } from "@/components/ui/FormFields";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

const passwordRule = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character");

const employeeSchema = z.object({
  firstName: z.string().min(2, "Name is required"),
  lastName: z.string().min(2, "Name is required"),
  password: z.union([passwordRule, z.literal("")]).optional(),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  designation: z.string().min(2, "Designation is required"),
  department: z.string().min(2, "Department is required"),
  salary: z.number().positive("Salary must be a positive number"),
  joiningDate: z.string().min(1, "Joining date is required"),
  status: z.enum(["ACTIVE", "INACTIVE"]),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

interface EmployeeFormProps {
  mode?: "create" | "edit";
  defaultValues?: Partial<EmployeeFormValues>;
  onSubmit: (values: CreateEmployeePayload) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export function EmployeeForm({
  mode = "create",
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel = "Save",
}: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      status: "ACTIVE",
      ...defaultValues,
    },
  });

  const handleFormSubmit = (values: EmployeeFormValues) => {
    const payload = { ...values };

    if (mode === "edit" && !payload.password) {
      delete payload.password;
    }

    onSubmit(payload as CreateEmployeePayload);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="max-w-lg space-y-4">
      <FormField label="First Name" error={errors.firstName} {...register("firstName")} />
      <FormField label="Last Name" error={errors.lastName} {...register("lastName")} />
      <FormField label="Email" type="email" error={errors.email} {...register("email")} />
      <FormField
        label={mode === "edit" ? "New Password (leave blank to keep current)" : "Password"}
        type="password"
        error={errors.password}
        {...register("password")}
      />
      <FormField label="Phone" type="tel" error={errors.phone} {...register("phone")} />
      <FormField label="Designation" error={errors.designation} {...register("designation")} />
      <FormField label="Department" error={errors.department} {...register("department")} />
      <FormField
        label="Salary"
        type="number"
        step="0.01"
        error={errors.salary}
        {...register("salary", {
          valueAsNumber: true
        })}
      />
      <FormField
        label="Joining Date"
        type="date"
        error={errors.joiningDate}
        {...register("joiningDate")}
      />

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Status</label>
        <Select
          {...register("status")}
          options={[
            { label: "Active", value: "ACTIVE" },
            { label: "Inactive", value: "INACTIVE" },
          ]}
        />
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
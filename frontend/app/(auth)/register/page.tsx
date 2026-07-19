"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRegisterCompany } from "@/hooks/useAuth";
import { FormField } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";

const registerSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[a-z]/, "Must contain a lowercase letter")
    .regex(/[0-9]/, "Must contain a number")
    .regex(/[^A-Za-z0-9]/, "Must contain a special character"),
  phone: z.string().min(10, "Enter a valid phone number"),
  designation: z.string().min(2, "Designation is required"),
  salary: z.coerce.number().positive("Salary must be a positive number"),
  joiningDate: z.string().min(1, "Joining date is required"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate, isPending, isError, error } = useRegisterCompany();

  const onSubmit = (values: RegisterFormValues) => {
    mutate(values);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F5F1] px-4 py-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-xl space-y-6 rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
      >
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Register your company</h1>
          <p className="mt-1 text-sm text-gray-500">
            You&apos;ll be set up as Super Admin as soon as this is submitted.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium uppercase text-gray-500">Company</p>
          <FormField
            label="Company Name"
            error={errors.companyName}
            {...register("companyName")}
          />
        </div>

        <div>
          <p className="mb-3 text-xs font-medium uppercase text-gray-500">Your Details</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="First Name" error={errors.firstName} {...register("firstName")} />
            <FormField label="Last Name" error={errors.lastName} {...register("lastName")} />
            <FormField
              label="Email"
              type="email"
              error={errors.email}
              {...register("email")}
            />
            <FormField
              label="Password"
              type="password"
              error={errors.password}
              {...register("password")}
            />
            <FormField label="Phone" type="tel" error={errors.phone} {...register("phone")} />
            <FormField
              label="Designation"
              error={errors.designation}
              {...register("designation")}
            />
            <FormField
              label="Salary"
              type="number"
              step="0.01"
              error={errors.salary}
              {...register("salary")}
            />
            <FormField
              label="Joining Date"
              type="date"
              error={errors.joiningDate}
              {...register("joiningDate")}
            />
          </div>
        </div>

        {isError && (
          <p className="text-sm text-red-600">
            {(error as Error)?.message ?? "Registration failed. Please try again."}
          </p>
        )}

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Setting up your company..." : "Register your company"}
        </Button>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#2F5D45] hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
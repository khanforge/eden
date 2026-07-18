import { InputHTMLAttributes } from "react";
import { FieldError } from "react-hook-form";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
}

export function FormField({ label, error, className = "", ...props }: FormFieldProps) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      <input
        className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none ${
          error
            ? "border-red-300 focus:border-red-500"
            : "border-gray-300 focus:border-gray-500"
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error.message}</p>}
    </div>
  );
}
import { LucideIcon } from "lucide-react";

interface CardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
}

export function Card({ label, value, icon: Icon }: CardProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-gray-100 text-gray-700">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs font-medium uppercase text-gray-500">{label}</p>
        <p className="text-xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
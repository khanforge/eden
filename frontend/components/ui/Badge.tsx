interface BadgeProps {
  status: "ACTIVE" | "INACTIVE";
}

export function Badge({ status }: BadgeProps) {
  const styles =
    status === "ACTIVE"
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-gray-100 text-gray-600 border-gray-200";

  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles}`}>
      {status === "ACTIVE" ? "Active" : "Inactive"}
    </span>
  );
}
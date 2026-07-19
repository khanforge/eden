"use client";

import { useCurrentUser } from "@/hooks/useAuth";
import { Avatar } from "@/components/ui/Avatar";
import { Loader } from "@/components/ui/Loader";

export default function ProfilePage() {
  const { data: user, isLoading, isError } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader />
      </div>
    );
  }

  if (isError || !user) {
    return <p className="text-sm text-gray-500">Unable to load profile.</p>;
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">My Profile</h1>

      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <Avatar name={fullName} />
          <div>
            <p className="text-base font-medium text-gray-900">{fullName}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-xs text-gray-400">{user.employeeCode}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
          <DetailField label="Phone" value={user.phone || "—"} />
          <DetailField label="Designation" value={user.designation || "—"} />
          <DetailField label="Department" value={user.department || "—"} />
          <DetailField label="Salary" value={user.salary ? `₹${user.salary.toLocaleString()}` : "—"} />
          <DetailField
            label="Joining Date"
            value={user.joiningDate ? new Date(user.joiningDate).toLocaleDateString() : "—"}
          />
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4">
          <p className="mb-2 text-xs font-medium uppercase text-gray-500">Groups</p>
          {user.groups.length ? (
            <div className="flex flex-wrap gap-2">
              {user.groups.map((group) => (
                <span
                  key={group}
                  className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700"
                >
                  {group}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No groups assigned</p>
          )}
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4">
          <p className="mb-2 text-xs font-medium uppercase text-gray-500">
            Permissions ({user.permissions.length})
          </p>
          {user.permissions.length ? (
            <div className="flex flex-wrap gap-2">
              {user.permissions.map((permission) => (
                <span
                  key={permission}
                  className="rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-mono text-gray-600"
                >
                  {permission}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No permissions assigned</p>
          )}
        </div>
      </div>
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
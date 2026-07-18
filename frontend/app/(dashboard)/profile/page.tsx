"use client";

import { useCurrentUser } from "@/hooks/useAuth";
import { Avatar } from "@/components/ui/Avatar";
import { Loader } from "@/components/ui/Loader";

export default function ProfilePage() {
    const { data: user, isLoading, isError } = useCurrentUser();
    console.log(user);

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

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">My Profile</h1>

      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-center gap-4">
          <Avatar name={`${user.firstName} ${user.lastName}`} />
          <div>
            <p className="text-base font-medium text-gray-900">{`${user.firstName} ${user.lastName}`}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="space-y-4 border-t border-gray-100 pt-4">
          <DetailField label="Groups" value={user.groups.length ? user.groups.join(", ") : "No groups assigned"} />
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
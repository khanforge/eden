"use client";

import { Bell, LogOut } from "lucide-react";
import { useCurrentUser, useLogout } from "@/hooks/useAuth";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

export function Topbar() {
  const { data: user } = useCurrentUser();
  const logout = useLogout();

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div />

      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-gray-700" aria-label="Notifications">
          <Bell size={20} />
        </button>

        {user && (
          <div className="flex items-center gap-3">
            <Avatar name={`${user.firstName} ${user.lastName}`} />
            <span className="text-sm font-medium text-gray-900">{`${user.firstName} ${user.lastName}`}</span>
          </div>
        )}

        <Button variant="ghost" onClick={logout}>
          <LogOut size={16} className="mr-1 inline" />
          Logout
        </Button>
      </div>
    </header>
  );
}
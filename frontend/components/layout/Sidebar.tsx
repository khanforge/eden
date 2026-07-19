"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, User } from "lucide-react";
import { usePermissions } from "@/hooks/usePermissions";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, requiredPermission: "dashboard.view" },
  { label: "Employees", href: "/employees", icon: Users, requiredPermission: "employee.view" },
  { label: "Profile", href: "/profile", icon: User, requiredPermission: null },
];

export function Sidebar() {
  const pathname = usePathname();
  const { hasPermission } = usePermissions();

  const visibleItems = navItems.filter(
    (item) => !item.requiredPermission || hasPermission(item.requiredPermission)
  );

  return (
    <aside className="flex h-screen w-60 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-6 py-5">
        <span className="text-lg font-semibold text-gray-900">Eden EMS</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {visibleItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
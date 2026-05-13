"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  FileEdit, 
  Users, 
  History, 
  LogOut, 
  Lock, 
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  user: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
}

export function DashboardNavigation({ user }: NavigationProps) {
  const pathname = usePathname();
  const role = user.role || "VIEWER";

  const navItems = [
    {
      name: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
      exact: true,
      locked: false,
    },
    {
      name: "Content",
      href: "/dashboard/editor",
      icon: FileEdit,
      exact: false,
      locked: role === "VIEWER",
    },
    {
      name: "Users",
      href: "/dashboard/users",
      icon: Users,
      exact: false,
      locked: role !== "ADMIN",
    },
    {
      name: "Audit Logs",
      href: "/dashboard/audit-logs",
      icon: History,
      exact: false,
      locked: role !== "ADMIN",
    },
  ];

  return (
    <aside className="w-full lg:w-56 border-r border-neutral-800 flex flex-col shrink-0 bg-neutral-950">
      {/* Brand */}
      <div className="px-5 py-4 border-b border-neutral-800">
        <h2 className="text-sm font-semibold text-neutral-200 tracking-tight">RBAC</h2>
        <p className="text-[11px] text-neutral-600 mt-0.5">Auth Dashboard</p>
      </div>

      {/* User info */}
      <div className="px-5 py-3 border-b border-neutral-800">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-neutral-800 flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-neutral-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-neutral-300 truncate">{user.name || "Demo User"}</p>
            <p className="text-[11px] text-neutral-600 truncate">{user.email}</p>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[11px] text-neutral-600">Role</span>
          <span className="text-[10px] font-mono font-medium text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded">
            {role}
          </span>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href} className="block">
              <div
                className={`flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-neutral-800 text-neutral-100"
                    : "text-neutral-500 hover:bg-neutral-900 hover:text-neutral-300"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </div>
                {item.locked && (
                  <Lock className="w-3 h-3 text-neutral-700" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Sign out */}
      <div className="px-3 py-3 border-t border-neutral-800 mt-auto">
        <Button
          variant="ghost"
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full justify-start text-xs text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900"
        >
          <LogOut className="w-4 h-4 mr-2" />
          <span>Sign out</span>
        </Button>
      </div>
    </aside>
  );
}

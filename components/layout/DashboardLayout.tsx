"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckSquare, GitBranch, LayoutDashboard, Network } from "lucide-react";

import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { cn } from "@/lib/utils";

export function DashboardLayout({
  children,
  user,
  connectedRepoName
}: {
  children: React.ReactNode;
  user: { name?: string | null; image?: string | null; email?: string | null };
  connectedRepoName?: string | null;
}) {
  const pathname = usePathname();

  const mobileNav = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/repo", label: "Repo", icon: GitBranch },
    { href: "/map", label: "Map", icon: Network },
    { href: "/checklist", label: "Checklist", icon: CheckSquare }
  ];

  return (
    <div className="flex min-h-screen bg-[#080C14] text-[#E6EDF3]">
      <Sidebar user={user} connectedRepoName={connectedRepoName} />

      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#21262D] bg-[#0D1117]/95 p-2 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-4 gap-1">
          {mobileNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center rounded-lg px-1 py-2 text-[11px]",
                  active ? "bg-[#161B22] text-[#E6EDF3]" : "text-[#8B949E]"
                )}
              >
                <Icon className={cn("mb-1 h-4 w-4", active && "text-[#2F81F7]")} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

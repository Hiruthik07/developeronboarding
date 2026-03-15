"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckSquare,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Menu,
  Network,
  Zap
} from "lucide-react";
import { useMemo, useState } from "react";
import { signOut } from "next-auth/react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/repo", label: "Repository", icon: GitBranch },
  { href: "/map", label: "Codebase Map", icon: Network },
  { href: "/checklist", label: "Checklist", icon: CheckSquare }
];

export function Sidebar({
  user,
  connectedRepoName
}: {
  user: { name?: string | null; image?: string | null; email?: string | null };
  connectedRepoName?: string | null;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const initials = useMemo(() => {
    const source = user.name || user.email || "DU";
    return source
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");
  }, [user.name, user.email]);

  return (
    <aside
      className={cn(
        "hidden h-screen border-r border-[#21262D] bg-[#0D1117] text-[#E6EDF3] md:block",
        collapsed ? "w-[86px]" : "w-[240px]"
      )}
    >
      <div className="flex h-full flex-col justify-between p-4">
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className={cn("flex items-center gap-2", collapsed && "justify-center")}> 
              <div className="grid h-8 w-8 place-items-center rounded-md bg-[#2F81F7]/20 text-[#2F81F7]">
                <Zap className="h-4 w-4" />
              </div>
              {!collapsed ? <span className="font-syne text-base font-bold">DevOnboard</span> : null}
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="text-[#8B949E] hover:bg-[#161B22] hover:text-[#E6EDF3]"
              onClick={() => setCollapsed((prev) => !prev)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>

          {!collapsed ? <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#484F58]">v1.0</p> : null}

          <p className={cn("mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[#484F58]", collapsed && "text-center")}>MAIN</p>
          <nav className="space-y-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm animate-fadeInUp",
                    active
                      ? "border-l-2 border-[#2F81F7] bg-[#161B22] text-white"
                      : "text-[#8B949E] hover:bg-[#161B22] hover:text-[#E6EDF3]",
                    collapsed && "justify-center"
                  )}
                >
                  <Icon className={cn("h-4 w-4", active ? "text-[#2F81F7]" : "text-[#8B949E] group-hover:text-[#E6EDF3]")} />
                  {!collapsed ? <span>{link.label}</span> : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#21262D] pt-3">
          {!collapsed ? (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#21262D] bg-[#161B22] px-3 py-1.5 text-xs text-[#8B949E]">
              <span className={cn("h-1.5 w-1.5 rounded-full", connectedRepoName ? "bg-[#56D364]" : "bg-[#484F58]")} />
              <span className="max-w-[145px] truncate">{connectedRepoName ?? "No repo"}</span>
            </div>
          ) : null}

          <div className={cn("flex items-center gap-3 rounded-xl bg-[#161B22] p-3", collapsed && "justify-center")}> 
            <Avatar>
              <AvatarImage src={user.image ?? undefined} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#E6EDF3]">{user.name ?? "Developer"}</p>
                <p className="truncate text-xs text-[#8B949E]">{user.email ?? ""}</p>
              </div>
            ) : null}

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-auto text-[#8B949E] hover:bg-[#0D1117] hover:text-[#E6EDF3]"
                    onClick={() => signOut({ callbackUrl: "/auth/signin" })}
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Sign out</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>
    </aside>
  );
}

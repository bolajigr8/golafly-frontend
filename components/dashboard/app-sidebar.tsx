"use client";

import {
  LayoutDashboard,
  FileText,
  Map,
  Settings,
  X,
  LogOut,
  GraduationCap,
  Briefcase,
  Layers,
  CreditCard,
  Users,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import type { LucideIcon } from "lucide-react";
import { Routes } from "@/routes";
import { AuthService } from "@/services/auth";
import { useStore } from "@/store/user-store";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { title: "Dashboard", url: Routes.dashboard, icon: LayoutDashboard },
  { title: "Offers", url: Routes.offersDashboard, icon: Briefcase },
  { title: "Programs", url: Routes.programsDashboard, icon: Layers },
  { title: "Academy", url: Routes.academyDashboard, icon: GraduationCap },
  { title: "Players", url: Routes.playersDashboard, icon: Users },
  {
    title: "Transactions",
    url: Routes.transactionsDashboard,
    icon: CreditCard,
  },
  {
    title: "Partner Apps",
    url: Routes.partnerApplicationsDashboard,
    icon: FileText,
  },
  { title: "Settings", url: Routes.settings, icon: Settings },
];

type AppSidebarProps = {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
};

export function AppSidebar({ mobileOpen, setMobileOpen }: AppSidebarProps) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { logout, userData } = useStore();
  const closeMobile = () => setMobileOpen(false);

  const isActive = (url: string) => {
    if (url === Routes.dashboard) {
      return pathname === url;
    }
    return pathname === url || pathname?.startsWith(url + "/");
  };

  async function handleLogout() {
    try {
      await AuthService.logout();
    } catch (error) {
      console.error("Logout request failed", error);
    } finally {
      logout();
    }
  }

  const sidebarContent = (
    <div className="flex flex-col h-full min-h-0">
      {/* Top section: Logo + Nav — scrolls on its own when it outgrows the viewport */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-4 pt-8 pb-4">
        {/* Logo Header */}
        <div className="mb-12">
          <Link href={Routes.home} className="flex items-center gap-2">
            <img src="/golaflyIcon.png" alt="Golafly Logo" className="w-20" />
            <span className="text-[#cfa052] font-bold text-sm tracking-[1.5px] uppercase">
              GOLAFLY
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <div className="space-y-1.5">
          {navItems.map((item) => {
            const active = isActive(item.url);
            return (
              <Link
                key={item.title}
                href={item.url}
                onClick={closeMobile}
                className={`
                  flex items-center gap-3 px-3 py-2.5 text-[14px] transition-all duration-200 border-b-2 border-transparent
                  ${
                    active
                      ? "text-white font-medium border-b-2 border-[#cfa052] bg-white/5"
                      : "text-white/60 font-normal hover:text-white/80 hover:bg-white/[0.03]"
                  }
                `}
              >
                <item.icon className="size-4.5 shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* User info — pinned to the bottom, always visible */}
      <div className="shrink-0 px-4 py-3 border-t border-white/10">
        <Popover>
          <PopoverTrigger asChild>
            <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-main/50">
              <div className="size-10 shrink-0 rounded-full bg-[rgba(207,160,82,0.12)] border border-[rgba(207,160,82,0.2)] flex items-center justify-center text-[#cfa052] text-xs font-semibold overflow-hidden">
                <img
                  src="/golafly/375ca775-1d44-442a-95b1-3fba035097b3.png"
                  alt="User"
                  className="size-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    (e.target as HTMLImageElement).parentElement!.textContent =
                      "JD";
                  }}
                />
              </div>
              <div className="min-w-0 flex-1 overflow-hidden">
                <p className="truncate text-[14px] font-medium text-white">
                  {userData?.first_name} {userData?.last_name}
                </p>
                <p className="truncate text-[13px] text-[#cfa052]/70">Admin</p>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent
            className="w-56 p-2 bg-[#0f1115] border-white/10 shadow-xl"
            align="end"
            side="top"
            sideOffset={8}
          >
            <div className="flex flex-col gap-1">
              <div className="px-2 py-1.5 text-xs text-white/50 font-medium">
                Signed in as {userData?.email || "admin"}
              </div>
              <div className="h-px bg-white/10 my-1" />
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 rounded-md px-2 py-2 text-sm text-red-400 hover:bg-red-400/10 hover:text-red-300 transition-colors text-left"
              >
                <LogOut className="size-4" />
                Logout
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );

  // ── Mobile: overlay drawer ──
  if (isMobile) {
    return (
      <>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            onClick={closeMobile}
          />
        )}
        <aside
          className={`
            fixed top-0 left-0 z-50 h-full w-65 bg-brand-green-main border-r border-white/10
            transition-transform duration-300 ease-in-out
            ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <button
            onClick={closeMobile}
            className="absolute top-5 right-4 size-8 flex items-center justify-center rounded-md hover:bg-white/10 text-white/60"
          >
            <X className="size-5" />
          </button>
          {sidebarContent}
        </aside>
      </>
    );
  }

  // ── Desktop: static sidebar ──
  return (
    <aside className="hidden md:flex flex-col shrink-0 w-65 h-screen sticky top-0 bg-brand-green-main border-r border-white/10">
      {sidebarContent}
    </aside>
  );
}

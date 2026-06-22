"use client";

import { Bell, Settings, ChevronRight, Menu } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const breadcrumbMap: Record<string, { parent: string; current: string }> = {
  "/dashboard": { parent: "Dashboard", current: "Overview" },
  "/applications": { parent: "Dashboard", current: "Applications" },
  "/tourism-packages": { parent: "Dashboard", current: "Packages" },
  "/settings": { parent: "Dashboard", current: "Settings" },
  "/academy-management": { parent: "Dashboard", current: "Academy" },
  "/offers-management": { parent: "Offers", current: "Overview" },
  "/partner-applications": { parent: "Dashboard", current: "Partner Applications" },
  "/players": { parent: "Dashboard", current: "Players" },
};

type DashboardHeaderProps = {
  onMenuClick?: () => void;
};

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const getCrumb = () => {
    const baseCrumb = breadcrumbMap[pathname ?? ""] ?? breadcrumbMap["/dashboard"];
    
    // Custom logic for pages with tabs
    if (pathname === "/offers-management") {
      const tab = searchParams.get("tab");
      if (tab) {
        return {
          parent: "Offers",
          current: tab.charAt(0).toUpperCase() + tab.slice(1)
        };
      }
    }
    
    return baseCrumb;
  };

  const crumb = getCrumb();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-dash-border bg-dash-bg/80 backdrop-blur-sm px-4 lg:px-8">
      {/* Left: hamburger + breadcrumb */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="md:hidden size-8 flex items-center justify-center rounded-md text-dash-text-muted hover:text-dash-text hover:bg-dash-surface"
        >
          <Menu className="size-5" />
        </button>

        {/* Mobile logo */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="size-7 rounded-lg bg-brand-green-main flex items-center justify-center">
            <img
              src="/golaflyIcon.png"
              alt="Golafly Logo"
              className="size-4 object-contain"
            />
          </div>
          <span className="text-dash-text font-bold text-sm tracking-[-0.5px]">
            GOLAFLY.
          </span>
        </div>

        {/* Breadcrumb */}
        <nav className="hidden md:flex items-center gap-2 text-[13px] whitespace-nowrap">
          <span className="text-dash-text-muted font-medium">
            {crumb.parent}
          </span>
          <ChevronRight className="size-3.5 text-dash-text-dim shrink-0" />
          <span className="text-dash-text font-medium">{crumb.current}</span>
        </nav>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <ThemeToggle className="hover:bg-dash-surface" />
        <button className="relative flex items-center justify-center size-8 rounded-md hover:bg-dash-surface">
          <Bell className="size-4.5 text-dash-text-muted" />
          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-dash-gold" />
        </button>
        <button className="flex items-center justify-center size-8 rounded-md hover:bg-dash-surface">
          <Settings className="size-4.5 text-dash-text-muted" />
        </button>
      </div>
    </header>
  );
}

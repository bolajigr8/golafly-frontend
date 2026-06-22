"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface SidebarItem {
  id: string;
  label: string;
}

interface LegalSidebarProps {
  title?: string;
  items: SidebarItem[];
}

export function LegalSidebar({ title = "Contents", items }: LegalSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || items[0]?.id;

  const isClickScrolling = useRef(false);
  const clickScrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTabClick = useCallback(
    (id: string) => {
      isClickScrolling.current = true;
      if (clickScrollTimer.current) clearTimeout(clickScrollTimer.current);

      router.push(`?tab=${id}`, { scroll: false });

      const element = document.getElementById(id);
      if (element) {
        const offset = 100;
        const top =
          element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }

      clickScrollTimer.current = setTimeout(() => {
        isClickScrolling.current = false;
      }, 900);
    },
    [router],
  );

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;

        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id) {
            router.replace(`?tab=${id}`, { scroll: false });
          }
        }
      },
      {
        rootMargin: "-10% 0px -30% 0px",
        threshold: 0.1,
      },
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items, router]);

  const currentLabel = items.find((i) => i.id === currentTab)?.label ?? title;

  return (
    <>
      {/* ── Mobile: Sticky Select ── */}
      <div className="lg:hidden w-full mb-6 sticky top-[84px] z-30 bg-white dark:bg-black pt-2 pb-3 border-b border-black/5 dark:border-white/5">
        <Select value={currentTab} onValueChange={(val) => handleTabClick(val)}>
          <SelectTrigger className="w-full rounded-2xl bg-[#F1F3EE] dark:bg-[#0D0D0D] border-black/5 dark:border-white/5 text-[#1A1C19] dark:text-white text-[13px] h-12">
            <SelectValue placeholder={currentLabel} />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-zinc-900 border-black/10 dark:border-white/10 z-50">
            {items.map((item) => (
              <SelectItem
                key={item.id}
                value={item.id}
                className={cn(
                  "text-[13px] cursor-pointer",
                  currentTab === item.id
                    ? "text-[#76B900] dark:text-[#a3ff00] font-semibold"
                    : "text-gray-600 dark:text-gray-400",
                )}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* ── Desktop: Sticky Sidebar ── */}
      <aside className="hidden lg:block w-[280px] shrink-0 sticky top-28 self-start">
        <div className="rounded-[24px] border border-black/5 dark:border-white/5 bg-[#F1F3EE] dark:bg-[#0D0D0D] overflow-hidden">
          {/* Header */}
          <div className="px-6 py-5 border-b border-black/5 dark:border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] font-bold text-[#76B900] dark:text-[#a3ff00]">
                {title}
              </span>
            </div>
          </div>

          {/* Items */}
          <nav className="flex flex-col py-2 max-h-[calc(100vh-220px)] overflow-y-auto scrollbar-hide">
            {items.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={cn(
                    "group relative flex items-center gap-3 px-6 py-2.5 text-left transition-all",
                    isActive
                      ? "text-[#1A1C19] dark:text-white"
                      : "text-gray-500 dark:text-gray-400 hover:text-[#1A1C19] dark:hover:text-white",
                  )}
                >
                  <span
                    className={cn(
                      "h-[2px] rounded-full transition-all",
                      isActive
                        ? "w-4 bg-[#a3ff00]"
                        : "w-2 bg-black/15 dark:bg-white/15 group-hover:w-3 group-hover:bg-[#a3ff00]/60",
                    )}
                  />
                  <span
                    className={cn(
                      "text-[13px] leading-snug",
                      isActive ? "font-bold" : "font-medium",
                    )}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}

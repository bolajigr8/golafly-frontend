"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  label: string;
  value: string;
}

interface TabNavProps {
  tabs: Tab[];
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  containerClass?: string;
  buttonClass?: string;
  activeClass?: string;
  inactiveClass?: string;
  lineClass?: string;
  activeLineClass?: string;
}

export const TabNav = ({
  tabs,
  currentTab,
  setCurrentTab,
  containerClass,
  buttonClass,
  activeClass,
  inactiveClass,
  lineClass,
  activeLineClass,
}: TabNavProps) => {
  const activeLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeLineRef.current) {
      const activeTabButton = document.querySelector(
        `button[data-tab-value="${currentTab}"]`
      ) as HTMLElement;
      if (activeTabButton) {
        activeLineRef.current.style.width = `${activeTabButton.offsetWidth}px`;
        activeLineRef.current.style.left = `${activeTabButton.offsetLeft}px`;
      }
    }
  }, [currentTab]);

  return (
    <div
      className={cn(
        "relative flex gap-0 overflow-x-auto scrollbar-hide border-b border-dash-border",
        containerClass
      )}
    >
      {/* Sliding active underline */}
      <div
        ref={activeLineRef}
        className={cn(
          "absolute bottom-0 h-[2px] bg-dash-gold transition-all duration-300",
          activeLineClass
        )}
      />

      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          data-tab-value={tab.value}
          onClick={() => setCurrentTab(tab.value)}
          className={cn(
            "relative pb-2.5 px-4 text-sm font-medium whitespace-nowrap transition-colors",
            buttonClass,
            currentTab === tab.value
              ? cn("text-dash-gold", activeClass)
              : cn(
                  "text-dash-text-muted hover:text-dash-text",
                  inactiveClass
                )
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

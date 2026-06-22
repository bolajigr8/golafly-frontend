"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { ProfileTab } from "@/components/dashboard/settings/profile-tab";
import { TeamsTab } from "@/components/dashboard/settings/teams-tab";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const tabs = [
  { key: "profile", label: "Profile" },
  { key: "teams", label: "Teams" },
  // { key: "email-templates", label: "Email Templates" },
  // { key: "notifications", label: "Notifications" },
  // { key: "api", label: "API" },
  { key: "system", label: "System" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SettingsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get("tab") as TabKey) || "profile";

  function switchTab(tab: TabKey) {
    router.push(`/settings?tab=${tab}`);
  }

  return (
    <div className=" flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-dash-text">Settings</h1>
        <p className="text-sm text-dash-text-muted mt-1">
          Manage your profile, preferences, and system configuration.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 sm:gap-6 border-b border-dash-border overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => switchTab(t.key)}
            className={`pb-2.5 text-sm font-medium transition-colors relative ${
              activeTab === t.key
                ? "text-dash-gold"
                : "text-dash-text-muted hover:text-dash-text"
            }`}
          >
            {t.label}
            {activeTab === t.key && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-dash-gold rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "profile" && <ProfileTab />}
      {activeTab === "teams" && <TeamsTab />}
      {activeTab === "system" && <PlaceholderTab title="System" />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Placeholder for other tabs                                         */
/* ------------------------------------------------------------------ */

function PlaceholderTab({ title }: { title: string }) {
  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl p-12 flex items-center justify-center">
      <p className="text-dash-text-muted text-sm">
        {title} settings coming soon.
      </p>
    </div>
  );
}

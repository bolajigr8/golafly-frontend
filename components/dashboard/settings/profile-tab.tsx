"use client";

import { UserCard } from "@/components/dashboard/settings/user-card";
import { ProfileSection } from "@/components/dashboard/settings/profile-section";
import { SecuritySection } from "@/components/dashboard/settings/security-section";
import { useStore } from "@/store/user-store";

export function ProfileTab() {
  const { userData } = useStore();
  const profileDefaults = {
    fullName: `${userData?.first_name || ""} ${userData?.last_name || ""}`.trim() || "",
    email: userData?.email || "",
    phone: "",
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <UserCard />

      {/* Right content */}
      <div className="flex-1 flex flex-col gap-6">
        <ProfileSection key={profileDefaults.email} defaultValues={profileDefaults} />
        <SecuritySection />

        {/* Footer actions */}
        <div className="flex items-center justify-end gap-3">
          {/* Optional: Add a global save/discard if needed */}
        </div>
      </div>
    </div>
  );
}

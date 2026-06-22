"use client";

import Image from "next/image";
import { LogOut, Trash2, Upload } from "lucide-react";
import { useStore } from "@/store/user-store";

const labelClass =
  "text-dash-text-muted text-xs uppercase tracking-wider font-semibold";

export function UserCard() {
  const { userData } = useStore();

  return (
    <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6">
      {/* User card */}
      <div className="bg-dash-surface border border-dash-border rounded-xl p-6 flex flex-col items-center gap-3">
        <div className="relative">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-dash-border">
            <Image
              src="/golafly/375ca775-1d44-442a-95b1-3fba035097b3.png"
              alt="User avatar"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <button className="absolute bottom-0 right-0 size-6 rounded-full bg-dash-gold flex items-center justify-center hover:bg-dash-gold/90 transition-colors">
            <Upload className="size-3 text-dash-text" />
          </button>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-dash-text">
            {userData?.first_name} {userData?.last_name}
          </p>
          <p className="text-xs text-dash-text-muted">{userData?.email}</p>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider bg-dash-gold/15 text-dash-gold px-2.5 py-0.5 rounded-full">
          {userData?.role || "Admin"}
        </span>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col gap-3">
        <h3 className={labelClass}>Quick Actions</h3>
        <button className="flex items-center gap-2 text-sm text-dash-text-muted hover:text-dash-text transition-colors">
          <LogOut className="size-4" />
          Sign out of all devices
        </button>
        <button className="flex items-center gap-2 text-sm text-dash-red hover:text-red-400 transition-colors">
          <Trash2 className="size-4" />
          Delete Account
        </button>
      </div>
    </aside>
  );
}

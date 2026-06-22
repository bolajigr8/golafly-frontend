"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  CalendarDays,
  Users,
  Eye,
  BarChart3,
  Pencil,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type PackageCategory = "Trial" | "Matchday" | "Venue";
export type PackageStatus = "Published" | "Draft";

export interface PackageItem {
  id: number;
  name: string;
  location: string;
  flag: string;
  dates: string;
  price: string;
  category: PackageCategory;
  status: PackageStatus;
  apps: string;
  views: string;
  image?: string;
}

interface PackageCardProps {
  pkg: PackageItem;
}

/* ------------------------------------------------------------------ */
/*  Category badge styles                                              */
/* ------------------------------------------------------------------ */

const categoryStyles: Record<PackageCategory, { bg: string; text: string }> = {
  Trial: {
    bg: "bg-dash-amber/15",
    text: "text-dash-amber",
  },
  Matchday: {
    bg: "bg-dash-blue/15",
    text: "text-dash-blue",
  },
  Venue: {
    bg: "bg-dash-green/15",
    text: "text-dash-green",
  },
};

const statusStyles: Record<PackageStatus, { dot: string; text: string }> = {
  Published: { dot: "bg-dash-green", text: "text-dash-green" },
  Draft: { dot: "bg-dash-amber", text: "text-dash-amber" },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function PackageCard({ pkg }: PackageCardProps) {
  const cat = categoryStyles[pkg.category];
  const st = statusStyles[pkg.status];

  return (
    <div className="bg-dash-surface border border-dash-border rounded-xl overflow-hidden group hover:border-dash-gold/30 transition-colors">
      {/* Image / header area */}
      <div className="relative h-40 bg-dash-bg overflow-hidden">
        {pkg.image && (
          <>
            <Image
              src={pkg.image}
              alt={pkg.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40" />
          </>
        )}
        {/* Category + Status badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <Badge
            className={`${cat.bg} ${cat.text} border-transparent text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 backdrop-blur-sm`}
          >
            {pkg.category}
          </Badge>
          <div className="flex items-center gap-1.5 text-xs font-medium bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
            <span className={`size-1.5 rounded-full ${st.dot}`} />
            <span className="text-white">{pkg.status}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-2.5">
        <h3 className="text-sm font-semibold text-dash-text leading-tight truncate">
          {pkg.name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-dash-text-dim">
          <MapPin className="size-3 shrink-0" />
          <span className="truncate">
            {pkg.location} {pkg.flag}
          </span>
        </div>

        {/* Dates */}
        <div className="flex items-center gap-1.5 text-xs text-dash-text-dim">
          <CalendarDays className="size-3 shrink-0" />
          <span className="truncate">{pkg.dates}</span>
        </div>

        {/* Price */}
        <p className="text-lg font-bold text-dash-gold mt-1">{pkg.price}</p>

        {/* Footer: stats + actions */}
        <div className="flex items-center justify-between pt-2 border-t border-dash-border">
          <div className="flex items-center gap-3 text-xs text-dash-text-dim">
            <span className="flex items-center gap-1">
              <Users className="size-3" />
              {pkg.apps}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="size-3" />
              {pkg.views}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              className="size-7 flex items-center justify-center rounded text-dash-text-dim hover:text-dash-gold hover:bg-dash-bg/5 transition-colors"
              title="Analytics"
            >
              <BarChart3 className="size-3.5" />
            </button>
            <button
              className="size-7 flex items-center justify-center rounded text-dash-text-dim hover:text-dash-gold hover:bg-dash-bg/5 transition-colors"
              title="Edit"
            >
              <Pencil className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

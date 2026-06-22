"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useGetAcademiesLanding } from "@/hooks/useGetAcademies";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import type { Academy } from "@/services/academy";

function parseFeatures(features: Academy["features"]): string[] {
  if (typeof features === "string") {
    try {
      const parsed = JSON.parse(features);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return features.split(",").map((f) => f.trim()).filter(Boolean);
    }
  }
  return Array.isArray(features) ? features : [];
}

function getDescription(desc: Academy["description"]): string {
  if (!desc) return "";
  const raw = typeof desc === "string" ? desc : (desc.html ?? "");
  return raw.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
}

function AcademyCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#0c0c0c] border border-zinc-200 dark:border-white/5 rounded-[32px] overflow-hidden flex flex-col animate-pulse">
      <div className="h-64 w-full bg-zinc-200 dark:bg-zinc-800" />
      <div className="p-8 md:p-10 flex flex-col gap-4">
        <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-7 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="grid grid-cols-2 gap-y-3 mt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
        <div className="mt-4 pt-6 border-t border-zinc-100 dark:border-white/5">
          <div className="h-12 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

function AcademyCard({ academy, index }: { academy: Academy; index: number }) {
  const img = academy.primary_image_url || "/placeholder-academy.png";
  const features = parseFeatures(academy.features).slice(0, 4);
  const desc = getDescription(academy.description);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white dark:bg-[#0c0c0c] border border-zinc-200 dark:border-white/5 rounded-[32px] overflow-hidden flex flex-col transition-all hover:border-[#b4ff39]/30"
    >
      <div className="relative h-64 w-full">
        <Image
          src={img}
          alt={academy.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute top-6 left-6">
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/10 uppercase tracking-widest">
            {academy.country_code} · {academy.city}
          </span>
        </div>
        <div className="absolute top-6 right-6">
          <span className="bg-[#b4ff39] text-black text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-tight">
            {academy.has_accommodation ? "Residential" : "Day Program"}
          </span>
        </div>
      </div>

      <div className="p-8 md:p-10 flex flex-col flex-grow">
        <div className="text-[#b4ff39] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
          {academy.duration_label}
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
          {academy.name}
        </h3>
        {desc && (
          <p className="text-zinc-500 dark:text-zinc-400 text-xs md:text-sm leading-relaxed mb-8 line-clamp-3">
            {desc}
          </p>
        )}
        {features.length > 0 && (
          <div className="grid grid-cols-2 gap-y-3 mb-10">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Check size={14} className="text-[#b4ff39]" />
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-tight">
                  {item}
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="mt-auto pt-8 border-t border-zinc-100 dark:border-white/5">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href={`/academy/${academy.id}`}
              className="inline-block bg-[#b4ff39] text-black px-8 py-4 rounded-full font-black text-xs uppercase tracking-tight shadow-lg shadow-[#b4ff39]/10"
            >
              View Details
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export default function TopTierTraining() {
  const { data, isLoading } = useGetAcademiesLanding();
  const academies = data?.data ?? [];

  return (
    <section
      id="top-tier"
      className="bg-zinc-50 dark:bg-black py-24 px-6 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 mb-16 items-end">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
              <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
                Our Academies
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white">
              Top-tier training <br /> across Europe
            </h2>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base leading-relaxed max-w-md">
            All academies offer professional coaching, quality facilities, and
            pathways to professional football. Programs range from intensive
            1-week camps to 6-month residential development.
          </p>
        </div>

        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          numberOfSkeleton={4}
          skeleton={<AcademyCardSkeleton />}
          contentClassName="grid grid-cols-1 md:grid-cols-2 gap-8"
          data={academies.length}
          emptyState={
            <p className="col-span-2 text-center py-16 text-zinc-400 text-sm">
              No academies available at the moment.
            </p>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academies.map((academy, index) => (
              <AcademyCard key={academy.id} academy={academy} index={index} />
            ))}
          </div>
        </FetchLoadingAndEmptyState>
      </div>
    </section>
  );
}

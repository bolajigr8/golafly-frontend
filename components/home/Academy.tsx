"use client";

import Link from "next/link";
import Image from "next/image";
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

function AcademyCardSkeleton() {
  return (
    <div className="flex flex-col rounded-[24px] bg-[#F1F3EE] dark:bg-[#080808] border border-black/5 dark:border-white/5 overflow-hidden animate-pulse">
      <div className="h-32 bg-zinc-200 dark:bg-zinc-800" />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-2 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-2 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-2 space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
      </div>
    </div>
  );
}

function AcademyCard({ academy, index }: { academy: Academy; index: number }) {
  const img = academy.primary_image_url || "";
  const features = parseFeatures(academy.features).slice(0, 3);
  const label = academy.has_accommodation ? "Residential Academy" : "Day Program";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group flex flex-col rounded-[24px] bg-[#F1F3EE] dark:bg-[#080808] border border-black/5 dark:border-white/5 overflow-hidden transition-all hover:border-[#a3ff00]/40"
    >
      <div className="h-32 overflow-hidden relative bg-zinc-200 dark:bg-zinc-800">
        {img && (
          <Image
            src={img}
            alt={academy.name}
            fill
            className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
          />
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <span className="text-[8px] uppercase tracking-[0.2em] text-[#76B900] dark:text-[#a3ff00] font-black mb-2">
          {label}
        </span>

        <h3 className="text-sm font-bold text-[#1A1C19] dark:text-white leading-tight mb-1">
          {academy.name}
        </h3>

        <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium mb-4">
          {academy.city}, {academy.country_name}
        </p>

        <div className="mt-auto space-y-1.5">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-2">
              <Check size={10} className="text-[#76B900] dark:text-[#a3ff00] shrink-0" strokeWidth={3} />
              <span className="text-[9px] font-bold text-gray-600 dark:text-gray-500 uppercase tracking-tighter">
                {feature}
              </span>
            </div>
          ))}
        </div>

        <Link
          href={`/academy/${academy.id}`}
          className="mt-4 text-[9px] font-black uppercase tracking-widest text-[#a3ff00] hover:underline"
        >
          View Details →
        </Link>
      </div>
    </motion.div>
  );
}

export default function AcademyGrid() {
  const { data: academiesData, isLoading } = useGetAcademiesLanding();
  const academies = academiesData?.data ?? [];

  return (
    <section className="w-full bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto py-20 px-6">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          numberOfSkeleton={4}
          skeleton={<AcademyCardSkeleton />}
          contentClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          data={academies.length}
          emptyState={
            <div className="col-span-4 flex flex-col items-center justify-center py-20 gap-4">
              <p className="text-gray-400 text-sm font-medium">No academies available right now.</p>
              <Link
                href="/academy"
                className="text-[10px] font-black uppercase tracking-widest text-[#a3ff00] hover:underline"
              >
                Browse Academies →
              </Link>
            </div>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {academies.map((academy, index) => (
              <AcademyCard key={academy.id} academy={academy} index={index} />
            ))}
          </div>
        </FetchLoadingAndEmptyState>
      </div>
    </section>
  );
}

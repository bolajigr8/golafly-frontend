"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LegalHeroProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  lastUpdated: string;
}

export function LegalHero({
  eyebrow = "Legal",
  title,
  highlight,
  description,
  lastUpdated,
}: LegalHeroProps) {
  return (
    <section className="w-full bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6 pt-20 pb-16 lg:pt-28 lg:pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00] shadow-[0_0_6px_rgba(163,255,0,0.55)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#76B900] dark:text-[#a3ff00] font-bold">
              {eyebrow}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-[#1A1C19] dark:text-white"
          >
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-[#76B900] dark:text-[#a3ff00]">
                  {highlight}
                </span>
              </>
            )}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-8 max-w-2xl text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            {description}
          </motion.p>

          {/* Last updated badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className={cn(
              "mt-10 inline-flex items-center gap-2 rounded-full",
              "border border-[#76B900]/20 dark:border-[#a3ff00]/20",
              "bg-[#a3ff00]/[0.06] dark:bg-[#a3ff00]/[0.08]",
              "px-4 py-2",
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] font-bold text-[#76B900] dark:text-[#a3ff00]">
              Last updated · {lastUpdated}
            </span>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/10" />
      </div>
    </section>
  );
}

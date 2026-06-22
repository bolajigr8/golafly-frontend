"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const upcomingShowcases = [
  {
    id: 1,
    city: "Madrid",
    country: "Spain",
    date: "June 2026",
    countryCode: "ES",
  },
  {
    id: 2,
    city: "London",
    country: "United Kingdom",
    date: "June 2026",
    countryCode: "UK",
  },
];

export const ShowcaseRegistration = () => {
  return (
    <section className="bg-zinc-50 dark:bg-black py-10 md:py-24 px-6 lg:px-20 transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Content */}
        <div className="order-2 lg:order-1">
          <header className="mb-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
              <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
                Upcoming Trials
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white mb-8">
              Secure your <br /> place at <br /> our next <br /> showcase
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base leading-relaxed max-w-md">
              Spaces are strictly limited to ensure maximum exposure for every
              player. Register today to guarantee your assessment.
            </p>
          </header>

          {/* Trial Cards Container */}
          <div className="grid sm:grid-cols-2 gap-4">
            {upcomingShowcases.map((trial) => (
              <motion.div
                key={trial.id}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-[#0c0c0c] border border-zinc-200 dark:border-white/[0.05] p-6 rounded-[24px] transition-all hover:border-[#b4ff39]/40"
              >
                <span className="inline-block bg-zinc-100 dark:bg-white/5 px-2 py-1 rounded text-[10px] font-bold text-zinc-400 dark:text-zinc-600 mb-4 uppercase tracking-widest">
                  {trial.countryCode}
                </span>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {trial.city}
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-600 font-medium">
                  {trial.country}
                </p>
                <p className="text-[#b4ff39] text-[10px] font-bold uppercase mt-4 tracking-wider">
                  {trial.date}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Image with Badge */}
        <div className="relative order-1 lg:order-2 h-[400px] md:h-[500px] w-full group">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-full w-full rounded-[40px] overflow-hidden border border-zinc-200 dark:border-white/10"
          >
            <Image
              src="/golafly/footballer.png" // Replace with actual player image path
              alt="Footballer in action"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-50/20 dark:from-black/40 to-transparent" />
          </motion.div>

          {/* Limited Spots Badge */}
          <div className="absolute -bottom-4 -right-4 md:bottom-[-10px] md:right-[-10px] bg-[#b4ff39] text-black px-6 py-3 rounded-2xl shadow-xl shadow-[#b4ff39]/20 transform rotate-3 hover:rotate-0 transition-transform cursor-default">
            <span className="text-xs font-black uppercase tracking-tighter">
              Limited Spots
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import React from "react";
import { motion } from "framer-motion";

export default function MissionVision() {
  return (
    <section className="bg-white dark:bg-black py-24 px-4 md:px-6 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Side: Mission */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
              Our Mission
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white mb-8">
            Creating accessible <br /> football pathways
          </h2>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-lg leading-relaxed max-w-lg">
            To create accessible, professional, and trusted football pathways
            for players, brands, and fans by delivering world-class programs,
            strategic partnerships, and life-changing experiences.
          </p>
        </motion.div>

        {/* Right Side: Vision Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          {/* Subtle glow effect behind card for dark mode */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#b4ff39]/20 to-transparent rounded-[40px] blur-xl opacity-0 group-hover:opacity-100 transition duration-1000" />

          <div className="relative bg-zinc-50 dark:bg-[#121513] border border-zinc-200 dark:border-white/5 p-10 md:p-14 rounded-[32px] md:rounded-[40px] transition-all duration-500 hover:border-[#b4ff39]/30">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
              <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
                Our Vision
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-zinc-950 dark:text-white mb-6 tracking-tight">
              A continent connected <br /> through football
            </h3>

            <p className="text-zinc-500 dark:text-zinc-400 text-xs md:text-sm leading-relaxed">
              To become Africa&apos;s leading global football platform,
              recognized for developing talent, delivering premium football
              experiences, and driving impactful sports marketing partnerships
              worldwide.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

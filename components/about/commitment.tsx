"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const commitments = [
  { label: "Ethical Representation" },
  { label: "Professional Standards" },
  { label: "Client Success" },
  { label: "Continuous Innovation" },
  { label: "Global Collaboration" },
];

export default function Commitment() {
  return (
    <section className="bg-white dark:bg-[#121513] py-10 md:py-24 px-4 md:px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <div className="flex items-center gap-2 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
              Our Commitment
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white max-w-4xl">
            We exist to help players <br className="hidden md:block" /> reach
            their dreams
          </h2>
        </motion.div>

        {/* Commitment Cards Grid */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {commitments.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-[140px] md:w-[180px] bg-zinc-50 dark:bg-[#000] border border-zinc-200 dark:border-white/5 p-6 md:p-8 rounded-[24px] flex flex-col items-center justify-center group hover:border-[#b4ff39]/40 transition-all duration-500"
            >
              {/* Animated Check Icon */}
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#b4ff39] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(180,255,57,0.2)] group-hover:scale-110 transition-transform">
                <Check
                  className="text-black w-5 h-5 md:w-6 md:h-6"
                  strokeWidth={3}
                />
              </div>

              <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

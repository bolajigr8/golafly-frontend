"use client";

import React from "react";
import { motion } from "framer-motion";

const benefits = [
  {
    id: "01",
    title: "Trusted Representation",
    description: "Transparent official and player fees. No hidden costs.",
  },
  {
    id: "02",
    title: "Global Network",
    description: "Direct access to clubs, venues, and hospitality partners.",
  },
  {
    id: "03",
    title: "Long Term Focus",
    description: "For fans and brands seeking premium experiences.",
  },
];

export const BookingBenefits = () => {
  return (
    <section className="bg-zinc-50 dark:bg-black py-10 md:py-24 px-6 transition-colors duration-500">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-950 dark:text-white mb-16">
          Why book with Golafly?
        </h2>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-[#111111] border border-zinc-200 dark:border-white/5 p-4 md:p-10 rounded-[24px] flex flex-col items-center group transition-all hover:border-[#b4ff39]/30"
            >
              <span className="text-[#b4ff39] font-mono text-xs font-bold mb-6 tracking-widest">
                {benefit.id}
              </span>

              <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
                {benefit.title}
              </h4>

              <p className="text-zinc-500 dark:text-zinc-500 text-xs md:text-sm leading-relaxed max-w-[200px]">
                {benefit.description}
              </p>

              {/* Decorative Accent */}
              <div className="mt-8 w-8 h-[1px] bg-zinc-200 dark:bg-white/10 group-hover:bg-[#b4ff39] group-hover:w-12 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

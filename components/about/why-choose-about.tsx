"use client";

import React from "react";
import { motion } from "framer-motion";

const reasons = [
  {
    id: "01",
    title: "Trusted International Network",
    desc: "Established relationships with clubs, academies, and agencies across Europe and Africa.",
  },
  {
    id: "02",
    title: "Licensed Football Representation",
    desc: "Full FIFA-licensed agent services with ethical, transparent player representation.",
  },
  {
    id: "03",
    title: "End-to-End Service Delivery",
    desc: "From initial inquiry to contract signing, we manage every step of the journey.",
  },
  {
    id: "04",
    title: "Transparent Processes",
    desc: "Clear fee structures, documented pathways, and honest communication at every stage.",
  },
  {
    id: "05",
    title: "Player-First Approach",
    desc: "Every decision prioritizes the best interests of our players and partners.",
  },
  {
    id: "06",
    title: "Strong European Presence",
    desc: "Offices in London and Barcelona with deep connections across top leagues.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white dark:bg-black py-10 md:py-24 px-4 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
              Why Choose Golafly
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white">
            Built on trust, <br /> driven by results
          </h2>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {reasons.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group bg-zinc-50 dark:bg-[#121513] border border-zinc-200 dark:border-white/5 p-8 rounded-[24px] hover:border-[#b4ff39]/30 transition-all duration-500"
            >
              <div className="flex flex-col h-full">
                <span className="text-[#b4ff39] font-mono text-[10px] font-bold tracking-widest mb-6">
                  {item.id}
                </span>

                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-4 group-hover:text-[#b4ff39] transition-colors">
                  {item.title}
                </h3>

                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MoveRight,
  ChevronRight,
  Globe,
  BarChart3,
  Volleyball,
} from "lucide-react";
import Link from "next/link";

const verticals = [
  {
    id: "01",
    title: "Football Tourism",
    icon: "⚽",
    desc: "We design and manage international football experiences, ensuring safe, professional, and unforgettable journeys for every client.",
    items: [
      "Professional club trials and showcases",
      "Matchday travel packages",
      "Stadium and museum tours",
      "Elite training camps",
    ],
    link: "/football-tourism",
  },
  {
    id: "02",
    title: "Player Management",
    icon: "🌍",
    desc: "We represent and develop emerging football talent, guiding players from grassroots to global opportunities with integrity.",
    items: [
      "Talent identification and scouting",
      "Career pathway planning",
      "Trial-to-contract support",
      "Professional representation",
    ],
    link: "/player-management",
  },
  {
    id: "03",
    title: "Sports Marketing",
    icon: "📈",
    desc: "We help brands connect with football audiences through high-impact, data-driven campaigns that deliver measurable returns.",
    items: [
      "Club and kit sponsorships",
      "Stadium advertising",
      "Matchday activations",
      "Digital partnerships",
    ],
    link: "/sports-marketing",
  },
];

export default function VerticalsSection() {
  return (
    <section className="bg-white dark:bg-black py-10 md:py-24 px-4 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
              What We Do
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white mb-10">
            Three verticals. <br /> One ecosystem.
          </h2>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-lg leading-relaxed max-w-xl">
            We operate at the intersection of player management, football
            tourism, and sports marketing — creating pathways that empower
            individuals and organisations to grow through football.
          </p>
        </div>

        {/* Verticals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {verticals.map((v, index) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-zinc-50 dark:bg-[#121513] border border-zinc-200 dark:border-white/5 p-8 rounded-[32px] flex flex-col hover:border-[#b4ff39]/30 transition-all duration-500"
            >
              {/* Card Header */}
              <div className="flex justify-between items-start mb-10">
                <span className="text-[#b4ff39] font-mono text-xs font-bold tracking-widest">
                  {v.id}
                </span>
                <div className="p-2 rounded-lg bg-white dark:bg-white/5 border-zinc-200 dark:border-white/10">
                  {v.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-4">
                {v.title}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-8">
                {v.desc}
              </p>

              {/* List Items */}
              <div className="space-y-3 mb-12">
                {v.items.map((item) => (
                  <div key={item} className="flex items-start gap-2 group/item">
                    <ChevronRight
                      size={14}
                      className="mt-0.5 text-zinc-400 group-hover/item:text-[#b4ff39] transition-colors"
                    />
                    <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-tight">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer Link */}
              <Link
                href={v.link}
                className="mt-auto pt-6 flex items-center justify-between group/link border-t border-zinc-200 dark:border-white/5"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-[#b4ff39]">
                  Explore {v.title}
                </span>
                <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-white/5 flex items-center justify-center group-hover/link:bg-[#b4ff39] group-hover/link:text-black transition-all">
                  <MoveRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

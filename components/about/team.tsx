"use client";

import React from "react";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { ContactSheet } from "./contact-sheet";

const Team = () => {
  const [isContactOpen, setIsContactOpen] = React.useState(false);
  const leader = {
    name: "George Adeola",
    role: "CEO & Founder",
    bio: "George founded Golafly to create a professional platform where talent meets opportunity and football meets innovation. With a unique blend of sports, technology, and business expertise, he leads Golafly's international partnerships and delivery across its three core verticals.",
    credentials: [
      "Bachelor's degree in Sports Education",
      "Master's degree in Tourism Marketing",
      "Full-time IT Consultant for major brands",
      "Licensed FIFA Agent (Registered)",
    ],
    image: "/team/george.jpg", // Replace with your actual image path
  };

  return (
    <>
      <ContactSheet
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <section className="bg-white dark:bg-black md:py-24 px-4 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
              <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
                Leadership
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white">
              Meet the team
            </h2>
          </motion.div>

          {/* Featured Leader Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-50 dark:bg-[#121513] border border-zinc-200 dark:border-white/5 rounded-[40px] overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row p-8 md:p-12 gap-12 lg:gap-20">
              {/* Image Container */}
              <div className="relative w-full lg:w-[450px] aspect-[4/5] rounded-[32px]">
                <div className="absolute rounded-[32px] inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />{" "}
                {/* Placeholder */}
                <Image
                  src="/suit logo.png"
                  alt={leader.name}
                  fill
                  className="object-cover  rounded-[32px] overflow-hidden transition-transform duration-700 group-hover:scale-105"
                />
                {/* Badge */}
                <div className="absolute bottom-[-20px] z-[9999] left-1/2 -translate-x-1/2 bg-[#b4ff39] px-6 py-2 rounded-full shadow-xl">
                  <span className="text-[10px] font-black uppercase tracking-widest text-black">
                    FIFA Licensed
                  </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="flex-1 flex flex-col justify-center">
                <div className="mb-8">
                  <h3 className="text-5xl md:text-6xl font-bold text-zinc-950 dark:text-white tracking-tighter mb-2">
                    {leader.name}
                  </h3>
                  <span className="text-[#b4ff39] text-[10px] font-bold uppercase tracking-[0.2em]">
                    {leader.role}
                  </span>
                </div>

                <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base leading-relaxed mb-10 max-w-xl">
                  {leader.bio}
                </p>

                {/* Credentials Box */}
                <div className="bg-white/50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-3xl p-8 mb-10">
                  <h4 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-widest mb-4">
                    Credentials:
                  </h4>
                  <ul className="space-y-3">
                    {leader.credentials.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1 h-1 rounded-full bg-[#b4ff39] mt-2" />
                        <span className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <motion.button
                  onClick={() => setIsContactOpen(true)}
                  whileHover={{ x: 5 }}
                  className="bg-[#b4ff39] text-black px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-3 w-fit shadow-lg shadow-[#b4ff39]/20"
                >
                  Contact George
                  <MoveRight size={16} strokeWidth={3} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Team;

"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const stadiums = [
  {
    name: "Santiago Bernabéu",
    location: "ES • Madrid, Spain",
    date: "AUG 2026",
    description:
      "Home of Real Madrid C.F. Capacity: 81,044 seats. Museum & stadium tour included.",
    price: "1,300",
    features: [
      "Home of Real Madrid",
      "81,044 Capacity",
      "Museum included",
      "Trophy Room Access",
    ],
    image: "/bernabeu.jpg",
  },
  {
    name: "Camp Nou",
    location: "ES • Barcelona, Spain",
    date: "SEP 2026",
    description:
      "Home of FC Barcelona. The largest stadium in Europe with an incredible museum.",
    price: "950",
    features: [
      "Home of FC Barcelona",
      "99,354 Capacity",
      "Messi Tribute Exhibit",
      "Trophy Room Access",
    ],
    image: "/camp-nou.jpg",
  },
  {
    name: "Old Trafford",
    location: "UK • Manchester, United Kingdom",
    date: "OCT 2026",
    description: "Home of Manchester United. The Theatre of Dreams awaits.",
    price: "750",
    features: [
      "Home of Manchester United",
      "74,879 Capacity",
      "Museum & Tour",
      "Player Tunnel Access",
    ],
    image: "/old-trafford.jpg",
  },
  {
    name: "Allianz Arena",
    location: "DE • Munich, Germany",
    date: "NOV 2026",
    description:
      "Home of Bayern Munich. Modern architecture meets football legacy.",
    price: "850",
    features: [
      "Home of Bayern Munich",
      "75,000 Capacity",
      "FIFA Museum Nearby",
      "Panoramic View",
    ],
    image: "/allianz.jpg",
  },
];

export const StadiumShowcase = () => {
  return (
    <section
      id="destinations"
      className="bg-zinc-50 dark:bg-black py-10 md:py-24 px-4 lg:px-20 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <header className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            <span className="text-[#b4ff39] text-[10px] font-bold tracking-[0.3em] uppercase">
              Top Football Destinations
            </span>
          </div>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-zinc-950 dark:text-white mb-8">
            Explore world- <br /> famous <br /> stadiums
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base max-w-lg leading-relaxed">
            Book directly and secure your unforgettable venue experience. All
            packages include stadium tour, museum access, and expert guides.
          </p>
        </header>

        {/* Stadium Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stadiums.map((stadium, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-[#0c0c0c] border border-zinc-200 dark:border-white/5 rounded-[32px] overflow-hidden flex flex-col transition-all hover:border-[#b4ff39]/30"
            >
              {/* Image Section */}
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={stadium.image}
                  alt={stadium.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/10 uppercase tracking-wider">
                    {stadium.location}
                  </span>
                  <span className="bg-[#b4ff39] text-black text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tight">
                    {stadium.date}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">
                  {stadium.name}
                </h3>
                <p className="text-zinc-400 text-xs mb-8 leading-relaxed font-medium">
                  {stadium.description}
                </p>

                {/* Feature List */}
                <div className="grid grid-cols-2 gap-y-3 mb-10">
                  {stadium.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2">
                      <Check size={14} className="text-[#b4ff39]" />
                      <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-tight">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer / Price */}
                <div className="mt-auto pt-8 border-t border-zinc-100 dark:border-white/5 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      From
                    </span>
                    <span className="text-2xl font-black text-zinc-900 dark:text-white tracking-tighter">
                      €{stadium.price}
                      <span className="text-xs font-bold text-zinc-400">
                        /person
                      </span>
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#b4ff39] text-black px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-tight shadow-lg shadow-[#b4ff39]/10"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

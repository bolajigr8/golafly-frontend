import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Globe, Users, TrendingUp } from "lucide-react";
import Link from "next/link";

const VerticalsSection = () => {
  const verticals = [
    {
      id: "01",
      title: "Football Tourism",
      path: "/football-tourism",
      description:
        "We design and manage world-class international football experiences end-to-end.",
      icon: <Globe size={20} />,
      features: [
        "Professional club trials & elite showcases",
        "Matchday travel packages with VIP access",
        "Stadium and museum immersive tours",
        "High-performance training camps",
      ],
    },
    {
      id: "02",
      title: "Player Management",
      description:
        "We represent and develop emerging football talent through certified global networks.",
      icon: <Users size={20} />,
      features: [
        "Talent identification and professional scouting",
        "Career pathway planning & contract advice",
        "Trial-to-contract representation support",
        "FIFA-licensed agent services worldwide",
      ],
      path: "/player-management",
    },
    {
      id: "03",
      title: "Sports Marketing",
      description:
        "We connect brands with passionate football audiences at scale.",
      icon: <TrendingUp size={20} />,
      features: [
        "Club & kit sponsorships for brands of all sizes",
        "Stadium advertising & perimeter board placements",
        "Matchday activations and fan experiences",
        "Digital partnerships and content creation",
      ],
      path: "/sports-marketing",
    },
  ];

  return (
    <section
      id="programs"
      className="w-full bg-[#fff] dark:bg-black transition-colors duration-300"
    >
      <div className="container mx-auto py-24 px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
              <span className="text-[10px] uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] font-bold">
                What We Do
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-[0.95] text-[#1A1C19] dark:text-white">
              Three verticals. <br />
              One ecosystem.
            </h2>
          </div>
          <div className="max-w-md lg:pt-12">
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed font-medium">
              We operate at the intersection of player management, football
              tourism, and sports marketing — creating pathways that empower
              individuals and organisations to grow through the {"world's"} most
              powerful sport.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verticals.map((v, idx) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-[32px] bg-[#EBEFE6] dark:bg-[#0D0D0D] border border-black/5 dark:border-b-[#a3ff00] hover:border-[#a3ff00]/30 transition-all duration-500 overflow-hidden"
            >
              <div className="flex justify-between items-start mb-12">
                <span className="text-[#76B900] dark:text-[#a3ff00] text-xs font-bold font-mono">
                  {v.id}
                </span>
                <div className="p-3 rounded-full bg-black/5 dark:bg-white/5 text-gray-400 dark:text-gray-600 group-hover:text-[#76B900] dark:group-hover:text-[#a3ff00] transition-colors">
                  {v.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-[#1A1C19] dark:text-white">
                {v.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs mb-8 leading-relaxed font-medium">
                {v.description}
              </p>

              <ul className="space-y-3 mb-10">
                {v.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[10px] font-bold text-gray-600 dark:text-gray-500 uppercase tracking-tight"
                  >
                    <ChevronRight
                      size={12}
                      className="mt-0.5 text-[#76B900] dark:text-[#a3ff00] shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={v.path}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] hover:gap-4 transition-all"
              >
                Learn more <ChevronRight size={14} strokeWidth={3} />
              </Link>

              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#a3ff00]/5 rounded-full blur-2xl group-hover:bg-[#a3ff00]/10 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VerticalsSection;

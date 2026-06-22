import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Routes } from "@/routes";

const SuccessGateway = () => {
  const reasons = [
    {
      id: "01",
      title: "Spanish Football Academies",
      description:
        "Direct partnerships with La Liga and Segunda División academies across Spain.",
    },
    {
      id: "02",
      title: "Premier Academy Facilities",
      description:
        "UEFA-licensed coaching staff, integrated education and language support.",
    },
    {
      id: "03",
      title: "Career Advancement",
      description:
        "Trial-to-contract representation with FIFA-licensed agents.",
    },
    {
      id: "04",
      title: "Transparent Processes",
      description:
        "Clear fee structures, documented pathways, ethical representation at every step.",
    },
  ];

  return (
    <section className="w-full bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto py-24 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
              <span className="text-[10px] uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] font-bold">
                Why Golafly
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] mb-8 text-[#1A1C19] dark:text-white">
              Your gateway to <br />
              <span className="text-[#76B900] dark:text-[#a3ff00]">
                international
              </span>{" "}
              <br />
              football <br />
              success.
            </h2>

            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed max-w-md mb-10 font-medium">
              Create your pathway to the pros through our unparalleled network,
              expertise, and real-world experience in global football.
            </p>
            <div className="flex">
              <Link
                href={Routes.applyNow}
                className="bg-[#a3ff00] text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform shadow-xl shadow-[#a3ff00]/20"
              >
                Apply Now <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {reasons.map((reason, idx) => (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group flex items-start justify-between p-6 rounded-2xl bg-[#F1F3EE] dark:bg-[#111111] border border-black/5 dark:border-white/5 hover:border-[#a3ff00]/30 transition-all cursor-default"
              >
                <div className="flex gap-6">
                  <span className="text-[#76B900] dark:text-[#a3ff00] text-[10px] font-bold mt-1">
                    {reason.id}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-[#1A1C19] dark:text-white">
                      {reason.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm font-medium">
                      {reason.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-gray-300 dark:text-gray-800 group-hover:text-[#76B900] dark:group-hover:text-[#a3ff00] transition-colors"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessGateway;

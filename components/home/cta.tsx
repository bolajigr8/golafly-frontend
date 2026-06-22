import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useRouter } from "next/navigation";

const CallToAction = () => {
  const router = useRouter();
  const benefits = [
    "No commitment required",
    "FIFA-licensed agents",
    "Response within 72h",
  ];

  return (
    <section className="relative py-32 px-6 overflow-hidden bg-white dark:bg-black transition-colors duration-300">
      {/* Decorative Radial Gradient Background Refined per Screenshot 2026-05-05 094444.png */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        {/* Main Glow */}
        <div className="absolute w-[600px] h-[400px] bg-[#a3ff00]/15 dark:bg-[#a3ff00]/10 blur-[140px] rounded-full" />

        {/* Subtle Outer Glow for depth */}
        <div className="absolute w-[900px] h-[600px] bg-[#a3ff00]/5 dark:bg-[#a3ff00]/5 blur-[180px] rounded-full opacity-50" />
      </div>

      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
            <span className="text-[10px] uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] font-black">
              Apply now
            </span>
          </div>

          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-[#1A1C19] dark:text-white mb-10">
            Ready to take <br />
            <span className="text-[#76B900] dark:text-[#a3ff00]">
              the next step?
            </span>
          </h2>

          <p className="text-gray-500 dark:text-[#D9DED6] text-sm md:text-base font-medium max-w-md mb-12">
            Submit your profile and our scouts will be in touch within 72 hours.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group bg-[#a3ff00] text-black px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-[#a3ff00]/20 transition-all mb-16"
            onClick={() => router.push("/apply-now")}
          >
            Start Application
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </motion.button>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Check
                  size={14}
                  className="text-[#76B900] dark:text-[#a3ff00]"
                  strokeWidth={3}
                />
                <span className="text-[10px] font-bold text-gray-400 dark:text-zinc-600 uppercase tracking-tight">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-zinc-800 to-transparent" />
    </section>
  );
};

export default CallToAction;

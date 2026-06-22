import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      quote:
        "Working with Golafly on our stadium activation gave our brand access to audiences that traditional media simply can’t reach.",
      author: "Lena Hoffmann",
      role: "Head of Partnerships • SportBrand GmbH",
      initials: "LH",
    },
    {
      quote:
        "Golafly opened doors I didn’t think were possible. Within three months of the trial, I had signed my first professional contract.",
      author: "Marcus Silva",
      role: "Midfielder • Signed to FC Girona B",
      initials: "MS",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-32 px-6 bg-white dark:bg-black transition-colors duration-300 overflow-hidden">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="flex items-center justify-center gap-2 mb-12">
          <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
          <span className="text-[10px] uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] font-black">
            Voices
          </span>
        </div>

        <div className="relative h-[300px] md:h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] text-[#1A1C19] dark:text-white mb-12">
                ”{testimonials[current].quote}”
              </h2>

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#a3ff00] flex items-center justify-center mb-4 shadow-lg shadow-[#a3ff00]/20">
                  <span className="text-black font-black text-xs">
                    {testimonials[current].initials}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#1A1C19] dark:text-white uppercase tracking-tighter">
                  {testimonials[current].author}
                </p>
                <p className="text-[10px] font-bold text-[#76B900] dark:text-[#a3ff00]/60 uppercase tracking-widest mt-1">
                  {testimonials[current].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1 rounded-full transition-all duration-500 ${
                current === idx
                  ? "w-8 bg-[#a3ff00]"
                  : "w-2 bg-gray-200 dark:bg-zinc-800 hover:bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Shield,
  User,
  Video,
  Loader2, // Added for loading state
} from "lucide-react";

export default function ApplyPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    dob: "",
    nationality: "",
    position: "",
    currentClub: "",
    programInterests: [] as string[],
    videoHighlights: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (interest: string) => {
    setFormData((prev) => {
      const current = prev.programInterests;
      const updated = current.includes(interest)
        ? current.filter((i) => i !== interest)
        : [...current, interest];
      return { ...prev, programInterests: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mocking an API call
    // console.log("Submitting Data:", formData);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form or redirect
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-500 pb-20">
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-[100] bg-[#b4ff39] text-black px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm"
          >
            <CheckCircle2 size={20} />
            Application submitted — our team reviews within 48h.
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#b4ff39] opacity-[0.06] blur-[120px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-[110px] font-bold tracking-tighter leading-[0.85] text-zinc-950 dark:text-white mb-8">
            Start Your <br />
            <span className="text-[#76B900] dark:text-[#b4ff39]">Journey</span>
          </h1>
        </div>
      </section>

      <section className="px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-zinc-50 dark:bg-[#0c0c0c] border border-zinc-200 dark:border-white/5 rounded-[48px] overflow-hidden p-8 md:p-16">
          <form onSubmit={handleSubmit} className="space-y-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-[#b4ff39]/10 flex items-center justify-center text-[#b4ff39]">
                  <User size={18} />
                </div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white uppercase tracking-widest">
                  Personal Info
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup
                  label="First Name *"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
                <InputGroup
                  label="Last Name *"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                />
                <InputGroup
                  label="Email *"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <InputGroup
                  label="Phone / WhatsApp *"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <InputGroup
                  label="Date of Birth *"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
                <SelectGroup
                  label="Nationality *"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  options={[
                    "United Kingdom",
                    "Spain",
                    "Portugal",
                    "Nigeria",
                    "Other",
                  ]}
                  required
                />
              </div>
            </div>

            <div className="pt-12 border-t border-zinc-200 dark:border-white/5">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-[#b4ff39]/10 flex items-center justify-center text-[#b4ff39]">
                  <Globe size={18} />
                </div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white uppercase tracking-widest">
                  Football Profile
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <SelectGroup
                  label="Primary Position *"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  options={[
                    "Goalkeeper",
                    "Defender",
                    "Midfielder",
                    "Winger",
                    "Forward",
                  ]}
                  required
                />
                <InputGroup
                  label="Current Club / Academy"
                  name="currentClub"
                  value={formData.currentClub}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-4 mb-8">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                  Program Interest *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    "Football Tourism",
                    "Player Management",
                    "Sports Marketing",
                  ].map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all ${formData.programInterests.includes(opt) ? "border-[#b4ff39] bg-[#b4ff39]/10" : "bg-white dark:bg-black/40 border-zinc-200 dark:border-[#555]"}`}
                    >
                      <input
                        type="checkbox"
                        className="w-5 h-5 accent-[#b4ff39]"
                        checked={formData.programInterests.includes(opt)}
                        onChange={() => handleCheckboxChange(opt)}
                      />
                      <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-tighter">
                        {opt}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <InputGroup
                  label="Video Link"
                  name="videoHighlights"
                  type="url"
                  value={formData.videoHighlights}
                  onChange={handleChange}
                  placeholder="https://youtube.com/..."
                />
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                    Additional Information
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/40 border border-zinc-200 dark:border-[#555] text-sm focus:border-[#b4ff39] outline-none transition-all dark:text-white resize-none"
                  />
                </div>
              </div>
            </div>

            <div className=" border-t border-zinc-200 dark:border-white/5 space-y-8">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#b4ff39] disabled:opacity-50 disabled:cursor-not-allowed text-black py-6 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-[#c5ff60] transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#b4ff39]/10"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} /> Processing...
                  </>
                ) : (
                  <>
                    Submit Application <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

/* Updated Helper Components with 'name' and 'onChange' */
function InputGroup({ label, name, value, onChange, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
        {label}
      </label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/40 border border-zinc-200 dark:border-[#555] text-sm focus:border-[#b4ff39] outline-none transition-all dark:text-white"
        {...props}
      />
    </div>
  );
}

function SelectGroup({ label, name, value, onChange, options, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/40 border border-zinc-200 dark:border-[#555] text-sm focus:border-[#b4ff39] outline-none transition-all dark:text-white"
        {...props}
      >
        <option value="">Select Option</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

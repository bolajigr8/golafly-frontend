"use client";

import { useState } from "react";
import { CircleCheckBig, LoaderCircle, MapPin, Calendar, User } from "lucide-react";
import { AcademyService, type Academy } from "@/services/academy";
import { toast } from "sonner";
import { CountryDropdown, type Country } from "@/components/ui/county-dropdown";

const POSITIONS = [
  "Goalkeeper",
  "Defender",
  "Midfielder",
  "Winger",
  "Striker / Forward",
];

export default function AcademyCheckoutCard({ academy }: { academy: Academy }) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    age: "",
    preferred_position: "",
  });

  const price = academy.price_from
    ? `${academy.price_currency} ${Number(academy.price_from).toLocaleString()}`
    : "Price on request";

  const handleCheckout = async () => {
    if (step === 1) {
      if (!formData.full_name || !formData.email || !formData.phone || !formData.age || !formData.preferred_position) {
        toast.error("Please fill in all required fields.");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      setStep(3);
      setIsLoading(true);
      try {
        const response = await AcademyService.checkout(academy.id, {
          full_name: formData.full_name,
          email: formData.email,
          phone: formData.phone,
          age: Number(formData.age),
          preferred_position: formData.preferred_position,
        });

        if (response?.data?.checkout_url) {
          window.location.href = response.data.checkout_url;
        } else {
          toast.error("Failed to create checkout session. Please try again.");
          setStep(2);
        }
      } catch (error: any) {
        toast.error(error?.response?.data?.message || "Checkout failed.");
        setStep(2);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div id="apply" className="sticky top-10 block transition-colors duration-300">
      <div className="relative rounded-[36px] border border-[#a3ff00]/60 bg-white dark:bg-[#050505] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.1)] dark:shadow-[0_0_80px_rgba(163,230,53,0.1)] overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-[#a3ff00]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a3ff00] mb-4">
            Academy Programme • {academy.city}, {academy.country_name}
          </p>

          <h3 className="text-[18px] font-black text-zinc-900 dark:text-[#F5F7F3] leading-tight uppercase">
            {academy.name}
          </h3>

          <div className="mt-6 space-y-3 text-zinc-500 dark:text-[#A6B0A3] font-medium text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-[#a3ff00]" />
              {academy.city}, {academy.country_name}
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-[#a3ff00]" />
              {academy.duration_label}
            </div>
            <div className="flex items-center gap-2">
              <User size={14} className="text-[#a3ff00]" />
              Ages: {academy.accepts_all_ages ? "All ages" : `${academy.age_min}–${academy.age_max}`}
            </div>
          </div>

          <div className="mt-8 flex items-end gap-2">
            <span className="text-5xl font-black text-zinc-900 dark:text-[#a3ff00]">
              {price}
            </span>
          </div>

          {/* Stepper */}
          <div className="mt-10 flex items-center justify-between text-center text-[10px] font-black uppercase tracking-widest relative">
            <div className="absolute top-[28px] left-[15%] right-[15%] h-[2px] bg-zinc-100 dark:bg-zinc-800 -z-0" />
            <div
              className="absolute top-[28px] left-[15%] h-[2px] bg-[#a3ff00] transition-all duration-500 ease-in-out -z-0 shadow-[0_0_10px_rgba(163,255,0,0.4)]"
              style={{ width: step === 1 ? "0%" : step === 2 ? "35%" : "70%" }}
            />
            {["Info", "Confirm", "Apply"].map((label, idx) => {
              const isCompleted = step >= idx + 1;
              return (
                <div key={idx} className="flex-1 relative z-10">
                  <span className={`transition-colors duration-300 ${isCompleted ? "text-[#a3ff00]" : "text-zinc-400 dark:text-zinc-700"}`}>
                    {label}
                  </span>
                  <div className={`w-10 mt-4 h-10 mx-auto rounded-full border-2 flex items-center justify-center mb-2 transition-all duration-500 bg-white dark:bg-[#050505] ${isCompleted ? "border-[#a3ff00] text-[#a3ff00] shadow-[0_0_15px_rgba(163,255,0,0.3)] scale-110" : "border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-700"}`}>
                    {idx + 1}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Step Views */}
          <div className="min-h-[280px]">
            {step === 1 && <InfoStep formData={formData} setFormData={setFormData} />}
            {step === 2 && <ConfirmStep academy={academy} formData={formData} price={price} />}
            {step === 3 && <RedirectingStep isLoading={isLoading} price={price} />}
          </div>

          {/* Footer */}
          <div className="mt-10 flex items-center justify-between text-sm border-t border-zinc-100 dark:border-zinc-900 pt-6">
            <span className="text-zinc-400 font-bold uppercase tracking-widest text-[10px]">Total Due</span>
            <span className="text-2xl font-black text-zinc-900 dark:text-[#a3ff00]">{price}</span>
          </div>

          {step !== 3 && (
            <div className="space-y-3 mt-8">
              <button
                onClick={handleCheckout}
                className="h-16 rounded-full bg-[#a3ff00] text-black w-full font-black uppercase text-sm tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#a3ff00]/20"
              >
                {step === 1 ? "Continue" : "Proceed to Payment"}
              </button>
              {step > 1 && (
                <button
                  onClick={() => setStep(1)}
                  className="w-full text-zinc-400 dark:text-zinc-500 font-bold text-[10px] uppercase tracking-widest py-2 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  ← Edit Information
                </button>
              )}
            </div>
          )}

          <p className="text-center text-[10px] font-bold text-zinc-300 dark:text-zinc-700 mt-6 tracking-widest uppercase">
            Secured by Stripe
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Step 1: Info form ─────────────────────────────────────────────────────────
function InfoStep({ formData, setFormData }: { formData: any; setFormData: any }) {
  const inputStyles = "w-full h-14 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 px-5 outline-none focus:border-[#a3ff00]/50 text-sm font-medium transition-all dark:text-white";

  return (
    <div className="mt-8 space-y-4">
      <div>
        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Full Name</label>
        <input
          placeholder="John Doe"
          className={inputStyles}
          value={formData.full_name}
          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
        />
      </div>
      <div>
        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Email</label>
        <input
          type="email"
          placeholder="john@example.com"
          className={inputStyles}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Phone</label>
          <input
            placeholder="+1..."
            className={inputStyles}
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Age</label>
          <input
            type="number"
            placeholder="18"
            min={1}
            max={99}
            className={inputStyles}
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 block">Preferred Position</label>
        <select
          className={inputStyles}
          value={formData.preferred_position}
          onChange={(e) => setFormData({ ...formData, preferred_position: e.target.value })}
        >
          <option value="" disabled>Select position</option>
          {POSITIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ─── Step 2: Confirm ───────────────────────────────────────────────────────────
function ConfirmStep({ academy, formData, price }: { academy: Academy; formData: any; price: string }) {
  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="w-full flex py-2 items-center justify-between border-b border-zinc-100 dark:border-zinc-900/50">
      <h2 className="text-[10px] uppercase font-black tracking-widest text-zinc-400">{label}</h2>
      <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-200">{value}</h4>
    </div>
  );
  return (
    <div className="mt-10 w-full space-y-1">
      <Row label="Academy" value={academy.name} />
      <Row label="Location" value={`${academy.city}, ${academy.country_name}`} />
      <Row label="Duration" value={academy.duration_label} />
      <Row label="Applicant" value={formData.full_name} />
      <Row label="Email" value={formData.email} />
      <Row label="Age" value={formData.age} />
      <Row label="Position" value={formData.preferred_position} />
      <Row label="Total" value={price} />
    </div>
  );
}

// ─── Step 3: Redirecting ───────────────────────────────────────────────────────
function RedirectingStep({ isLoading, price }: { isLoading: boolean; price: string }) {
  return (
    <div className="w-full flex flex-col items-center justify-center py-10 gap-6">
      <div className="relative">
        {isLoading ? (
          <LoaderCircle className="text-[#a3ff00] animate-spin" size={60} strokeWidth={3} />
        ) : (
          <CircleCheckBig className="text-[#a3ff00]" size={60} strokeWidth={3} />
        )}
      </div>
      <div className="text-center">
        <h2 className="text-lg font-black uppercase tracking-tighter dark:text-white">Redirecting</h2>
        <p className="text-xs text-zinc-500 max-w-[200px] mt-2 font-medium">
          Completing your {price} secure checkout via Stripe.
        </p>
      </div>
    </div>
  );
}

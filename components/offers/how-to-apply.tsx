import { Search, FileText, UserCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "1. Browse Offers",
    description:
      "View available trials and exclusive club offers listed above.",
  },
  {
    icon: FileText,
    title: "2. Submit Application",
    description:
      "Apply directly through our secure online form for evaluation.",
  },
  {
    icon: UserCheck,
    title: "3. Get Reviewed",
    description:
      "Our team reviews your profile and forwards it to the partner clubs.",
  },
];

export default function HowToApply() {
  return (
    <section className="dark-section relative w-full bg-gradient-to-b from-brand-green-main to-[#000d08] border-t border-b border-[rgba(0,0,0,0.08)] py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1200px] mx-auto px-custom">
        {/* Section Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-brand-gold-main text-[28px] lg:text-[32px] font-bold uppercase">
            How to Apply
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] lg:gap-[40px] mb-[40px] lg:mb-[60px]">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="bg-[rgba(255,255,255,0.02)] border border-[rgba(0,0,0,0.08)] rounded-[4px] p-[24px] lg:p-[32px] flex flex-col items-center text-center min-h-[220px] lg:min-h-[240px]"
              >
                {/* Icon */}
                <div className="bg-[rgba(238,188,101,0.1)] rounded-full size-[56px] lg:size-[60px] flex items-center justify-center mb-[20px] lg:mb-[24px]">
                  <Icon className="size-[24px] lg:size-[28px] text-brand-gold-main" />
                </div>

                {/* Title */}
                <h3 className="text-lp-text-heading text-[16px] lg:text-[18px] font-bold mb-[12px] lg:mb-[14px]">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-lp-text-subtle text-[13px] lg:text-[14px] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="text-center opacity-70">
          <p className="text-lp-text-subtle text-[13px] lg:text-[14px]">
            All applications are screened by Golafly&apos;s Player Management
            Team before being sent to our partner clubs.
          </p>
        </div>
      </div>
    </section>
  );
}

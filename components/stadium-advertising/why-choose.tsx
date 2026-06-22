"use client";

const steps = [
  { number: 1, label: "Consultation" },
  { number: 2, label: "Location\nSelection" },
  { number: 3, label: "Creative\nDesign" },
  { number: 4, label: "Ad\nPlacement" },
  { number: 5, label: "Real-Time\nAdjustments" },
  { number: 6, label: "Performance\nReporting" },
];

export default function WhyChoose() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Diamond Divider */}
        <div className="flex items-center justify-center gap-3 mb-[40px]">
          <div
            className="h-px w-[100px]"
            style={{
              background:
                "linear-gradient(to right, rgba(230,184,16,0), #e6b810 50%, rgba(230,184,16,0))",
            }}
          />
          <div className="w-2 h-2 bg-brand-gold-main rotate-45" />
          <div
            className="h-px w-[100px]"
            style={{
              background:
                "linear-gradient(to right, rgba(230,184,16,0), #e6b810 50%, rgba(230,184,16,0))",
            }}
          />
        </div>

        {/* Section Header */}
        <div className="text-center mb-[40px] lg:mb-[50px]">
          <h2 className="text-brand-gold-main text-[22px] lg:text-[24px] font-bold uppercase tracking-[1px] mb-[14px]">
            Why Choose Golafly?
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px]">
            Your brand is in prime, broadcast-visible locations at the heart of
            the action.
          </p>
        </div>

        {/* Steps - Desktop */}
        <div className="hidden lg:block">
          <div className="relative flex items-start justify-between px-[20px]">
            {/* Connecting Line */}
            <div
              className="absolute h-px left-[60px] right-[60px] top-[24px] opacity-30"
              style={{
                background:
                  "linear-gradient(to right, rgba(230,184,16,0), #e6b810 20%, #e6b810 80%, rgba(230,184,16,0))",
              }}
            />

            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col gap-[16px] items-center w-[120px] relative z-10"
              >
                {/* Number Circle */}
                <div className="bg-lp-bg border-2 border-brand-gold-main rounded-full w-[48px] h-[48px] flex items-center justify-center shadow-[0px_0px_15px_0px_rgba(230,184,16,0.2)]">
                  <span className="text-brand-gold-main text-[18px] font-bold">
                    {step.number}
                  </span>
                </div>

                {/* Label */}
                <p className="text-lp-text text-[14px] font-semibold leading-[1.3] text-center whitespace-pre-line">
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Steps - Mobile (Vertical) */}
        <div className="lg:hidden">
          <div className="relative flex flex-col items-start gap-[20px] pl-[16px]">
            {/* Vertical Connecting Line */}
            <div
              className="absolute w-px left-[39px] top-[24px] bottom-[24px] opacity-30"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(230,184,16,0), #e6b810 20%, #e6b810 80%, rgba(230,184,16,0))",
              }}
            />

            {steps.map((step) => (
              <div
                key={step.number}
                className="flex items-center gap-[16px] relative z-10"
              >
                {/* Number Circle */}
                <div className="bg-lp-bg border-2 border-brand-gold-main rounded-full w-[48px] h-[48px] min-w-[48px] flex items-center justify-center shadow-[0px_0px_15px_0px_rgba(230,184,16,0.2)]">
                  <span className="text-brand-gold-main text-[18px] font-bold">
                    {step.number}
                  </span>
                </div>

                {/* Label */}
                <p className="text-lp-text text-[14px] font-semibold leading-[1.3]">
                  {step.label.replace(/\n/g, " ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

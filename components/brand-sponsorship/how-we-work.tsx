"use client";

const steps = [
  { number: 1, label: "Consultation &\nNeeds\nAssessment" },
  { number: 2, label: "Market &\nAudience\nAnalysis" },
  { number: 3, label: "Opportunity\nIdentification" },
  { number: 4, label: "Proposal &\nBudget Planning" },
  { number: 5, label: "Partnership\nNegotiation" },
  { number: 6, label: "Activation\nExecution" },
  { number: 7, label: "Performance\nReporting" },
];

export default function HowWeWork() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Section Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px] lg:mb-[16px]">
            How We Work With Brands
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal leading-[1.6]">
            We provide end-to-end sponsorship management, including:
          </p>
        </div>

        {/* Steps - Desktop */}
        <div className="hidden lg:block pt-[16px]">
          <div className="relative flex items-start justify-between px-[8px]">
            {/* Connecting Line */}
            <div
              className="absolute h-px left-[40px] right-[40px] top-[16px] opacity-70"
              style={{
                background:
                  "linear-gradient(to right, rgba(214,172,71,0), #d6ac47 50%, rgba(214,172,71,0))",
              }}
            />

            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col gap-[8px] items-center w-[90px] pb-[4px] relative z-10"
              >
                {/* Number Circle */}
                <div className="bg-[rgba(0,0,0,0.9)] border-2 border-[#d6ac47] rounded-full w-[32px] h-[32px] flex items-center justify-center">
                  <span className="text-[#d6ac47] text-[13px] font-semibold">
                    {step.number}
                  </span>
                </div>

                {/* Label */}
                <p className="text-lp-text-muted text-[11px] font-semibold leading-[1.3] text-center whitespace-pre-line">
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Steps - Mobile (Vertical) */}
        <div className="lg:hidden pt-[16px]">
          <div className="relative flex flex-col items-start gap-[20px] pl-[16px]">
            {/* Vertical Connecting Line */}
            <div
              className="absolute w-px left-[31px] top-[20px] bottom-[20px] opacity-70"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(214,172,71,0), #d6ac47 20%, #d6ac47 80%, rgba(214,172,71,0))",
              }}
            />

            {steps.map((step) => (
              <div
                key={step.number}
                className="flex items-center gap-[16px] relative z-10"
              >
                {/* Number Circle */}
                <div className="bg-[rgba(0,0,0,0.9)] border-2 border-[#d6ac47] rounded-full w-[32px] h-[32px] min-w-[32px] flex items-center justify-center">
                  <span className="text-[#d6ac47] text-[13px] font-semibold">
                    {step.number}
                  </span>
                </div>

                {/* Label */}
                <p className="text-lp-text-muted text-[12px] font-semibold leading-[1.3]">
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

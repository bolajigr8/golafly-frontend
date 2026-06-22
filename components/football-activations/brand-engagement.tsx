"use client";

const stats = [
  { value: "+150k", label: "Fan engagements per season" },
  { value: "4x", label: "Social media impact" },
  { value: "+800%", label: "Average return on activations" },
];

export default function BrandEngagement() {
  return (
    <section className="dark-section relative w-full bg-[rgba(0,0,0,0.96)] py-[60px] lg:py-[75px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        <div className="flex flex-col items-center gap-[32px]">
          {/* Heading */}
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase text-center">
            Drive Mass Brand Engagement
          </h2>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[32px] w-full">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-brand-gold-main text-[28px] lg:text-[36px] font-bold">
                  {stat.value}
                </span>
                <span className="text-lp-text-subtle text-[13px] lg:text-[14px] font-normal text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <p className="text-lp-text-subtle text-[12px] lg:text-[14px] font-normal text-center max-w-[700px] italic">
            &ldquo;Our fan zone activation drove over 150,000 engagements and
            doubled our social reach during the league season.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}

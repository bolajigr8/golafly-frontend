"use client";

export default function Overview() {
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

        {/* Content */}
        <div className="text-center max-w-[750px] mx-auto">
          <h2 className="text-brand-gold-main text-[20px] lg:text-[24px] font-bold uppercase tracking-[1px] mb-[16px] lg:mb-[24px]">
            Overview
          </h2>
          <p className="text-lp-text text-[14px] lg:text-[16px] leading-[1.6]">
            Reach hundreds of thousands of football fans by advertising your
            brand in the heart of the action. Golafly provides premium stadium
            advertising solutions that ensure maximum visibility during matches
            in top-tier leagues.
          </p>
        </div>
      </div>
    </section>
  );
}

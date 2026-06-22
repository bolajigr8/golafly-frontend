"use client";

export function MissionVision() {
  return (
    <section className="bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="container-custom px-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[60px]">
          {/* Mission */}
          <div className="flex flex-col gap-4">
            <div className="mb-2">
              <h2 className="text-brand-gold-main text-[24px] lg:text-[28px] font-bold uppercase tracking-[2px] mb-4">
                Our Mission
              </h2>
              <div className="w-16 h-[2px] bg-brand-gold-main" />
            </div>
            <p className="text-lp-text-muted text-[15px] lg:text-[16px] leading-[28px]">
              To create accessible, professional, and trusted football pathways
              for players, brands, and fans by delivering world-class programs,
              strategic partnerships, and life-changing experiences.
            </p>
          </div>

          {/* Vision */}
          <div className="flex flex-col gap-4">
            <div className="mb-2">
              <h2 className="text-brand-gold-main text-[24px] lg:text-[28px] font-bold uppercase tracking-[2px] mb-4">
                Our Vision
              </h2>
              <div className="w-16 h-[2px] bg-brand-gold-main" />
            </div>
            <p className="text-lp-text-muted text-[15px] lg:text-[16px] leading-[28px]">
              To become Africa&apos;s leading global football platform,
              recognized for developing talent, delivering premium football
              experiences, and driving impactful sports marketing partnerships
              worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

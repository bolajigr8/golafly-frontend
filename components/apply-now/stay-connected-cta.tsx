"use client";

export default function StayConnectedCTA() {
  return (
    <section className="relative w-full bg-lp-bg border-t border-lp-border-strong py-[60px] lg:py-[80px]">
      <div className="w-full max-custom px-custom">
        {/* Stay Connected Heading */}
        <div className="mb-[40px] lg:mb-[50px]">
          <h2 className="text-lp-text-heading text-[16px] lg:text-[18px] font-normal tracking-[1px] uppercase">
            STAY CONNECTED
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] lg:gap-[60px]">
          {/* Trusted Representation */}
          <div className="flex flex-col items-center text-center gap-[16px] lg:gap-[20px]">
            <div className="border-2 border-brand-gold-main rounded-full w-[56px] h-[56px] lg:w-[64px] lg:h-[64px] flex items-center justify-center">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L3 7V11C3 16 6 20.5 12 22C18 20.5 21 16 21 11V7L12 2Z"
                  stroke="#d8b05a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className="flex flex-col gap-[8px]">
              <h3 className="text-brand-gold-main text-[15px] lg:text-[16px] font-extrabold tracking-[1px] uppercase">
                TRUSTED REPRESENTATION
              </h3>
              <p className="text-lp-text-subtle text-[12px] lg:text-[13px] leading-[1.5]">
                Transparent, ethical, and player first representation.
              </p>
            </div>
          </div>

          {/* Global Network */}
          <div className="flex flex-col items-center text-center gap-[16px] lg:gap-[20px]">
            <div className="border-2 border-brand-gold-main rounded-full w-[56px] h-[56px] lg:w-[64px] lg:h-[64px] flex items-center justify-center">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="#d8b05a"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                  stroke="#d8b05a"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
            <div className="flex flex-col gap-[8px]">
              <h3 className="text-brand-gold-main text-[15px] lg:text-[16px] font-extrabold tracking-[1px] uppercase">
                GLOBAL NETWORK
              </h3>
              <p className="text-lp-text-subtle text-[12px] lg:text-[13px] leading-[1.5]">
                Access to be connected by Golafly partners worldwide.
              </p>
            </div>
          </div>

          {/* Long-Term Focus */}
          <div className="flex flex-col items-center text-center gap-[16px] lg:gap-[20px]">
            <div className="border-2 border-brand-gold-main rounded-full w-[56px] h-[56px] lg:w-[64px] lg:h-[64px] flex items-center justify-center">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                  stroke="#d8b05a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className="flex flex-col gap-[8px]">
              <h3 className="text-brand-gold-main text-[15px] lg:text-[16px] font-extrabold tracking-[1px] uppercase">
                LONG-TERM FOCUS
              </h3>
              <p className="text-lp-text-subtle text-[12px] lg:text-[13px] leading-[1.5]">
                For players seeking professional, ready career paths.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

export function Values() {
  return (
    <section className="relative w-full bg-lp-bg border-t border-lp-border-strong">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full py-[81px]">
        <div className="container-custom px-custom">
          <div className="flex gap-[40px] items-start justify-between">
            {/* Value 1 - Trusted Representation */}
            <div className="flex gap-[20px] items-start w-full max-w-[413px]">
              {/* Icon */}
              <div className="border border-brand-gold-main rounded-[25px] w-[50px] h-[50px] min-w-[50px] flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-[11px]">
                <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[1px] uppercase leading-normal">
                  TRUSTED
                  <br />
                  REPRESENTATION
                </h3>
                <p className="text-lp-text-subtle text-[14px] font-normal leading-[22.4px]">
                  Transparent, ethical, and player first representation.
                </p>
              </div>
            </div>

            {/* Value 2 - Global Network */}
            <div className="flex gap-[20px] items-start w-full max-w-[413px]">
              {/* Icon */}
              <div className="border border-brand-gold-main rounded-[25px] w-[50px] h-[50px] min-w-[50px] flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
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

              {/* Content */}
              <div className="flex flex-col gap-[11px]">
                <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[1px] uppercase leading-normal">
                  GLOBAL
                  <br />
                  NETWORK
                </h3>
                <p className="text-lp-text-subtle text-[14px] font-normal leading-[22.4px]">
                  Access to clubs, coaches and decision makers.
                </p>
              </div>
            </div>

            {/* Value 3 - Long Term Focus */}
            <div className="flex gap-[20px] items-start w-full max-w-[413px]">
              {/* Icon */}
              <div className="border border-brand-gold-main rounded-[25px] w-[50px] h-[50px] min-w-[50px] flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22 12h-4l-3 9L9 3l-3 9H2"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-[11px]">
                <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[1px] uppercase leading-normal">
                  LONG TERM
                  <br />
                  FOCUS
                </h3>
                <p className="text-lp-text-subtle text-[14px] font-normal leading-[22.4px]">
                  Career building, not one off trials.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden relative w-full px-custom py-12">
        <div className="flex flex-col gap-6  mx-auto">
          {/* Value 1 */}
          <div className="flex gap-4 items-start">
            <div className="border border-brand-gold-main rounded-[20px] w-[40px] h-[40px] min-w-[40px] flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                  stroke="#d8b05a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                Trusted Representation
              </h3>
              <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                Transparent, ethical, and player first representation.
              </p>
            </div>
          </div>

          {/* Value 2 */}
          <div className="flex gap-4 items-start">
            <div className="border border-brand-gold-main rounded-[20px] w-[40px] h-[40px] min-w-[40px] flex items-center justify-center">
              <svg
                width="20"
                height="20"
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
            <div className="flex flex-col gap-2">
              <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                Global Network
              </h3>
              <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                Access to clubs, coaches and decision makers.
              </p>
            </div>
          </div>

          {/* Value 3 */}
          <div className="flex gap-4 items-start">
            <div className="border border-brand-gold-main rounded-[20px] w-[40px] h-[40px] min-w-[40px] flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 12h-4l-3 9L9 3l-3 9H2"
                  stroke="#d8b05a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                Long Term Focus
              </h3>
              <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                Career building, not one off trials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

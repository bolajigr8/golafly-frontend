"use client";

export default function WhyChoose() {
  return (
    <section className="relative w-full bg-lp-bg-alt border-t border-b border-lp-border">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full py-[81px]">
        <div className="container-custom px-custom">
          <div className="flex flex-col gap-[60px]">
            {/* Heading */}
            <div>
              <h2 className="text-lp-text-heading text-[32px] font-semibold tracking-[1px] uppercase leading-normal">
                WHY CHOOSE{" "}
                <span className="text-brand-gold-main">GOLAFLY?</span>
              </h2>
            </div>

            {/* Features Grid */}
            <div className="flex gap-[40px] items-start justify-center">
              {/* Feature 1 - Trusted Representation */}
              <div className="flex gap-[20px] items-start w-[413.33px]">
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
                      d="M12 2L4 6V11C4 16 7 20 12 22C17 20 20 16 20 11V6L12 2Z"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M9 12L11 14L15 10"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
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
                    We represent our players professionally, ethically, and
                    transparently.
                  </p>
                </div>
              </div>

              {/* Feature 2 - Global Network */}
              <div className="flex gap-[20px] items-start w-[413.33px]">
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
                      r="10"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M2 12H22"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 2C14.5 4.5 16 8 16 12C16 16 14.5 19.5 12 22C9.5 19.5 8 16 8 12C8 8 9.5 4.5 12 2Z"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      strokeLinecap="round"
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
                    Linked to clubs, scouts and agents in leading football
                    markets.
                  </p>
                </div>
              </div>

              {/* Feature 3 - Long Term Focus */}
              <div className="flex gap-[20px] items-start w-[413.34px]">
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
                      d="M3 12L7 8L12 13L21 4"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 4V10H15"
                      stroke="#d8b05a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-[11px]">
                  <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[1px] uppercase leading-normal">
                    LONG
                    <br />
                    TERM FOCUS
                  </h3>
                  <p className="text-lp-text-subtle text-[14px] font-normal leading-[22.4px]">
                    Ongoing support to build a players career, not just a deal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden relative w-full px-custom py-12">
        <div className="flex flex-col gap-6 ">
          {/* Heading */}
          <div>
            <h2 className="text-lp-text-heading text-[28px] font-semibold tracking-[1px] uppercase leading-normal">
              WHY CHOOSE <span className="text-brand-gold-main">GOLAFLY?</span>
            </h2>
          </div>

          {/* Features Stack */}
          <div className="flex flex-col gap-6">
            {/* Feature 1 */}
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
                    d="M12 2L4 6V11C4 16 7 20 12 22C17 20 20 16 20 11V6L12 2Z"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M9 12L11 14L15 10"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                  Trusted Representation
                </h3>
                <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                  We represent our players professionally, ethically, and
                  transparently.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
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
                    r="10"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M2 12H22"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 2C14.5 4.5 16 8 16 12C16 16 14.5 19.5 12 22C9.5 19.5 8 16 8 12C8 8 9.5 4.5 12 2Z"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                  Global Network
                </h3>
                <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                  Linked to clubs, scouts and agents in leading football
                  markets.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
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
                    d="M3 12L7 8L12 13L21 4"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21 4V10H15"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                  Long Term Focus
                </h3>
                <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                  Ongoing support to build a players career, not just a deal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

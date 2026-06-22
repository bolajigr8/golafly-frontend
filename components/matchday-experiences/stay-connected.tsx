"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function StayConnected() {
  return (
    <section className="dark-section relative w-full bg-gradient-to-b from-[#1a1814] to-[#25221d] border-t border-b border-lp-border-strong">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full py-[81px]">
        <div className="container-custom px-custom">
          <div className="flex flex-col gap-[60px]">
            {/* Heading */}
            <div>
              <h2 className="text-lp-text-heading text-[32px] font-semibold tracking-[1px] uppercase leading-normal">
                STAY{" "}
                <span
                  className="bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(157.335deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  CONNECTED
                </span>
              </h2>
            </div>

            {/* Features Grid */}
            <div className="flex gap-[40px] items-start justify-between">
              {/* Feature 1 - Trusted Representation */}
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
                      r="3"
                      stroke="#d8b05a"
                      strokeWidth="2"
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
                    Transparent official and player fees.
                  </p>
                </div>
              </div>

              {/* Feature 2 - Global Network */}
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
                    Agrees to be contacted by Golafly.
                  </p>
                </div>
              </div>

              {/* Feature 3 - Long Term Focus */}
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
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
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
                    For players seeking professional. Propy.
                  </p>
                </div>
              </div>
            </div>

            {/* Partner Logos */}
            <div className="border-t border-lp-border-strong pt-[32px] opacity-50">
              <Marquee autoFill speed={40} pauseOnHover>
                <div className="flex items-center gap-8 mr-8">
                  <Image
                    src="/partners/heineken.svg"
                    alt="Heineken"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/fifa.svg"
                    alt="FIFA"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/nike.svg"
                    alt="Nike"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/laliga.svg"
                    alt="LaLiga"
                    width={100}
                    height={50}
                    className="h-[50px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/fcb.svg"
                    alt="FCB"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/inte-minland.svg"
                    alt="Inter Milan"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/stars.svg"
                    alt="Stars"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                </div>
              </Marquee>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden relative w-full px-4 py-12">
        <div className="flex flex-col gap-6 max-w-[335px] mx-auto">
          {/* Heading */}
          <div>
            <h2 className="text-lp-text-heading text-[28px] font-semibold tracking-[1px] uppercase leading-normal">
              STAY{" "}
              <span
                className="bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(157.335deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                  WebkitTextFillColor: "transparent",
                }}
              >
                CONNECTED
              </span>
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
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="#d8b05a"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-brand-gold-main text-[16px] font-semibold tracking-[0.5px] uppercase leading-normal">
                  Trusted Representation
                </h3>
                <p className="text-lp-text-subtle text-[13px] leading-[20.8px]">
                  Transparent official and player fees.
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
                  Agrees to be contacted by Golafly.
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
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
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
                  For players seeking professional. Propy.
                </p>
              </div>
            </div>

            {/* Partner Logos Mobile */}
            <div className="border-t border-lp-border-strong pt-6 opacity-50">
              <Marquee autoFill speed={40} pauseOnHover>
                <div className="flex items-center gap-6 mr-6">
                  <Image
                    src="/partners/heineken.svg"
                    alt="Heineken"
                    width={60}
                    height={30}
                    className="h-[30px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/fifa.svg"
                    alt="FIFA"
                    width={60}
                    height={30}
                    className="h-[30px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/nike.svg"
                    alt="Nike"
                    width={60}
                    height={30}
                    className="h-[30px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/laliga.svg"
                    alt="LaLiga"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/fcb.svg"
                    alt="FCB"
                    width={60}
                    height={30}
                    className="h-[30px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/inte-minland.svg"
                    alt="Inter Milan"
                    width={60}
                    height={30}
                    className="h-[30px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/stars.svg"
                    alt="Stars"
                    width={60}
                    height={30}
                    className="h-[30px] w-auto grayscale"
                  />
                </div>
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

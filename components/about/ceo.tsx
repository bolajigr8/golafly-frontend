"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Routes } from "@/routes";
import { ContactSheet } from "./contact-sheet";

export function Ceo() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const credentials = [
    {
      text: "Bachelor's degree in Sports Education",
    },
    {
      text: "Master's degree in Tourism Marketing",
    },
    {
      text: "Full-time IT Consultant for major brands",
    },
    {
      text: "Licensed FIFA Agent (Registered)",
    },
  ];

  return (
    <section className="bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="container-custom px-custom">
        <h2 className="text-brand-gold-main text-[24px] font-semibold uppercase tracking-[2px] mb-2">
          Leadership
        </h2>
        <div className="w-12 h-[2px] bg-brand-gold-main mb-[40px]" />

        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[60px] items-center lg:items-start">
          {/* Image */}
          <div className="relative w-full max-w-[220px] h-[275px] rounded-[4px] overflow-hidden shrink-0">
            <Image
              src="/suit logo.png"
              alt="George Adeola"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] to-transparent" />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-[8px] w-full">
            <h3 className="text-lp-text-heading text-[28px] lg:text-[36px] font-bold uppercase tracking-[1px]">
              George Adeola
            </h3>
            <p className="text-brand-gold-main text-[14px] lg:text-[16px] uppercase tracking-[2px] mb-[24px]">
              CEO & FOUNDER
            </p>

            {/* Credentials */}
            <div className="flex flex-col gap-[16px] mb-[24px]">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-center gap-[12px]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="7"
                      cy="7"
                      r="6"
                      stroke="#d8b05a"
                      strokeWidth="1"
                    />
                  </svg>
                  <span className="text-lp-text-muted text-[14px] lg:text-[15px]">
                    {credential.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Bio */}
            <p className="text-lp-text-muted text-[14px] lg:text-[15px] leading-[27px] mb-4">
              George Adeola holds a Bachelor&apos;s degree in Sports Education
              and a Master&apos;s degree in Tourism Marketing. He is a licensed
              FIFA agent and a full-time IT consultant for leading global
              brands.
            </p>
            <p className="text-lp-text-muted text-[14px] lg:text-[15px] leading-[27px] mb-4">
              With a unique blend of sports, technology, and business expertise,
              George founded Golafly to create a professional platform where
              talent meets opportunity and football meets innovation.
            </p>
            <p className="text-lp-text-muted text-[14px] lg:text-[15px] leading-[27px] mb-[32px]">
              Under his leadership, Golafly continues to build strong
              international partnerships and deliver high-quality services
              across its three core verticals.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-[16px]">
              <button
                onClick={() => setIsContactOpen(true)}
                className="btn-primary"
              >
                CONTACT US
              </button>
              {/* <Link href={Routes.applyNow} className="btn-outline">
                APPLY NOW &gt;
              </Link> */}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Sheet */}
      <ContactSheet
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </section>
  );
}

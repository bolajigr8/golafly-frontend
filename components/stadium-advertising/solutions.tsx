"use client";

import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";

const solutions = [
  {
    image: "/67c66c7aad4ac1557ac31f7bc7e687b809649dc2.png",
    title: "PITCHSIDE LED BOARDS",
    description:
      "Advertise on rotating LED boards along the pitch perimeter for continuous, high-impact brand exposure during live matches.",
    price: "FROM €300K",
  },
  {
    image: "/15b7acd4c9bb375e97435b7830b43d695e41997c.png",
    title: "DIGITAL STADIUM BILLBOARDS",
    description:
      "Showcase your brand on large digital screens inside the stadium for powerful, dynamic visibility visible to all spectators.",
    price: "FROM €500K",
  },
  {
    image: "/2a148630fafe72085a7b2f1dce06165a0abc2e4b.png",
    title: "TUNNEL & PRESS ROOM",
    description:
      "Sponsor the tunnel entrance and press area for exclusive player association and high media visibility during interviews.",
    price: "FROM €200K",
  },
];

interface SolutionCardProps {
  solution: (typeof solutions)[0];
}

function SolutionCard({ solution }: SolutionCardProps) {
  return (
    <div className="relative w-full h-[480px] group">
      {/* Image */}
      <div className="absolute left-0 right-0 top-[20px] pb-[26px]">
        <div className="relative w-full h-[200px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] rounded-[4px] transition-shadow">
          <Image
            src={solution.image}
            alt={solution.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Title */}
      <div className="absolute left-0 right-0 top-[260px] pb-[13px]">
        <h3 className="text-lp-text-heading text-[16px] lg:text-[18px] font-bold uppercase text-center">
          {solution.title}
        </h3>
      </div>

      {/* Description */}
      <div className="absolute left-0 right-0 top-[295px] px-[20px] pb-[20px]">
        <p className="text-lp-text-subtle text-[13px] lg:text-[14px] leading-[1.5] text-center">
          {solution.description}
        </p>
      </div>

      {/* Price Button */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[410px]">
        <Link
          href="/apply-now?program=sports-marketing"
          className="btn-primary"
        >
          {solution.price}
        </Link>
      </div>
    </div>
  );
}

export default function Solutions() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Section Header */}
        <div className="text-center mb-[40px]">
          <h2 className="text-brand-gold-main text-[22px] lg:text-[24px] font-bold uppercase tracking-[1px] mb-[14px]">
            Stadium Advertising Solutions
          </h2>
          <p className="text-lp-text-subtle text-[14px]">
            We provide end-to-end sponsorship management, including:
          </p>
        </div>

        {/* Solutions - Desktop: flex with dividers */}
        <div className="hidden lg:flex items-start justify-center w-full">
          <div className="flex-1 min-w-0">
            <SolutionCard solution={solutions[0]} />
          </div>

          {/* Vertical Divider 1 */}
          <div className="h-[480px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />

          <div className="flex-1 min-w-0">
            <SolutionCard solution={solutions[1]} />
          </div>

          {/* Vertical Divider 2 */}
          <div className="h-[480px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />

          <div className="flex-1 min-w-0">
            <SolutionCard solution={solutions[2]} />
          </div>
        </div>

        {/* Solutions Carousel - Mobile */}
        <div className="lg:hidden">
          <CardCarousel>
            {solutions.map((solution, index) => (
              <div key={index} className="px-2">
                <SolutionCard solution={solution} />
              </div>
            ))}
          </CardCarousel>
        </div>
      </div>
    </section>
  );
}

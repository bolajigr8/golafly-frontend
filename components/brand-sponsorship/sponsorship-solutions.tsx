"use client";

import Image from "next/image";
import CardCarousel from "@/components/shared/CardCarousel";

const solutions = [
  {
    image: "/57e27bf745ac9520c0fe138db54c66560d73d609.png",
    title: "Sponsorship Strategy Development",
    type: "description" as const,
    description:
      "We analyse your goals, target audience, and budget to create a customized sponsorship roadmap aligned with your brand.",
  },
  {
    image: "/09a16f9c6158078b7189560e9640f907e01b26c3.png",
    title: "Club & League Partnership Access",
    type: "list" as const,
    items: [
      "Professional clubs",
      "Academies",
      "Leagues",
      "Tournament organizers",
    ],
  },
  {
    image: "/0bdc19c1ef321a406a20fd5d4ef44a4ca6156168.png",
    title: "Brand Asset Placement",
    type: "list" as const,
    items: [
      "Match kits",
      "Training gear",
      "Stadium billboards & LED boards",
      "Digital platforms & fan zones",
    ],
  },
  {
    image: "/290039e181466d06bfcc82a29fd1df39e704ce04.png",
    title: "Activation & Campaign Management",
    type: "list" as const,
    items: [
      "Fan experiences",
      "Matchday promotions",
      "Digital activations & giveaways",
      "Influencer collaboration",
    ],
  },
];

interface SolutionCardProps {
  solution: (typeof solutions)[0];
}

function SolutionCard({ solution }: SolutionCardProps) {
  return (
    <div className="dark-section bg-[rgba(0,0,0,0.85)] border border-[rgba(255,255,255,0.1)] rounded-[6px] overflow-hidden flex h-full min-h-[160px]">
      {/* Image */}
      <div className="relative w-[140px] lg:w-[146px] min-w-[140px] lg:min-w-[146px] bg-lp-bg-alt">
        <Image
          src={solution.image}
          alt={solution.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-[8px] p-[16px] lg:px-[18px] lg:py-[16px]">
        <h3 className="text-brand-gold-main text-[14px] lg:text-[15px] font-semibold leading-normal">
          {solution.title}
        </h3>

        {solution.type === "description" ? (
          <p className="text-lp-text-muted text-[12px] lg:text-[13px] font-normal leading-[1.6]">
            {solution.description}
          </p>
        ) : (
          <ul className="space-y-[2px] pl-[14px] pt-[4px]">
            {solution.items?.map((item, idx) => (
              <li
                key={idx}
                className="text-lp-text-muted text-[12px] lg:text-[13px] font-normal leading-[1.4] list-disc marker:text-lp-text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function SponsorshipSolutions() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Section Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px] lg:mb-[16px]">
            Our Sponsorship Solutions
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal leading-[1.6]">
            We provide end-to-end sponsorship management, including:
          </p>
        </div>

        {/* Solutions Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 gap-[20px] lg:gap-[22px]">
          {solutions.map((solution, index) => (
            <SolutionCard key={index} solution={solution} />
          ))}
        </div>

        {/* Solutions Carousel - Mobile */}
        <div className="md:hidden">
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

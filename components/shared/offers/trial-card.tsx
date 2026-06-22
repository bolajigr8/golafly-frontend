import Link from "next/link";
import { Routes } from "@/routes";

export interface TrialOffer {
  id: number;
  offerType: "trials";
  countryCode: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  featured: boolean;
  window: string;
  location: string;
  position: string;
  ageBand: string;
  deadline: string;
  benefits: string[];
}

export function TrialCard({ offer }: { offer: TrialOffer }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className="bg-[#111827] px-2 py-0.5 rounded">
              <span className="text-white text-[11px] font-bold uppercase tracking-[0.5px]">
                {offer.countryCode}
              </span>
            </div>
            {offer.featured && (
              <div className="bg-[#dcfce7] dark:bg-[rgba(46,204,113,0.18)] px-2 py-0.5 rounded">
                <span
                  className={`text-[#16a34a] dark:text-[#a7f3d0] text-[10px] font-bold uppercase tracking-[0.5px]`}
                >
                  {offer.category}
                </span>
              </div>
            )}
          </div>
          <Link href={Routes.applyNow} className="block">
            <h3 className="text-lp-text-heading text-[17px] font-bold leading-tight truncate hover:text-brand-gold-main transition-colors cursor-pointer">
              {offer.title}
            </h3>
          </Link>
        </div>
        <div className="bg-lp-bg-card-alt border border-lp-border px-2.5 py-1 rounded-full shrink-0 ml-3">
          <span className="text-lp-text-subtle text-[10px] font-bold uppercase tracking-[0.6px]">
            {offer.window}
          </span>
        </div>
      </div>

      <p className="text-lp-text-subtle text-[13px] leading-[1.5] mb-3 line-clamp-2">
        {offer.description}
      </p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3 py-3 border-t border-b border-lp-border mb-3">
        <div>
          <p className="text-lp-text-subtle text-[10px] font-bold uppercase tracking-[0.5px] mb-0.5">
            Location
          </p>
          <p className="text-lp-text-heading text-[13px] font-semibold">
            {offer.location}
          </p>
        </div>
        <div>
          <p className="text-lp-text-subtle text-[10px] font-bold uppercase tracking-[0.5px] mb-0.5">
            Position
          </p>
          <p className="text-lp-text-heading text-[13px] font-semibold">
            {offer.position}
          </p>
        </div>
        <div>
          <p className="text-lp-text-subtle text-[10px] font-bold uppercase tracking-[0.5px] mb-0.5">
            Age Band
          </p>
          <p className="text-lp-text-heading text-[13px] font-semibold">
            {offer.ageBand}
          </p>
        </div>
        <div>
          <p className="text-lp-text-subtle text-[10px] font-bold uppercase tracking-[0.5px] mb-0.5">
            Deadline
          </p>
          <p className="text-lp-text-heading text-[13px] font-semibold">
            {offer.deadline}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <Link
          href={Routes.applyNow}
          className="btn-primary !py-2 !px-5 !text-[13px]"
        >
          Apply now
        </Link>
        <div className="flex items-center gap-3">
          {offer.benefits.slice(0, 2).map((benefit, idx) => (
            <span key={idx} className="text-lp-text-subtle text-[11px]">
              ✓ {benefit}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TrialCardMobile({ offer }: { offer: TrialOffer }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <div className="bg-[#111827] px-2 py-0.5 rounded">
          <span className="text-white text-[10px] font-bold uppercase tracking-[0.5px]">
            {offer.countryCode}
          </span>
        </div>
        {offer.featured && (
          <div className="bg-[#dcfce7] dark:bg-[rgba(46,204,113,0.18)] px-2 py-0.5 rounded">
            <span
              className={`text-[#16a34a] dark:text-[#a7f3d0] text-[9px] font-bold uppercase`}
            >
              {offer.category}
            </span>
          </div>
        )}
        <div className="bg-lp-bg-card-alt border border-lp-border px-2 py-0.5 rounded-full ml-auto">
          <span className="text-lp-text-subtle text-[9px] font-bold uppercase tracking-[0.5px]">
            {offer.window}
          </span>
        </div>
      </div>
      <Link href={Routes.applyNow} className="block mb-1">
        <h3 className="text-lp-text-heading text-[15px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>
      <p className="text-lp-text-subtle text-[11px] leading-[1.5] mb-3 line-clamp-2">
        {offer.description}
      </p>
      <div className="grid grid-cols-2 gap-3 py-2.5 border-t border-b border-lp-border mb-3">
        <div>
          <p className="text-lp-text-subtle text-[9px] font-bold uppercase tracking-[0.5px]">
            Location
          </p>
          <p className="text-lp-text-heading text-[11px] font-semibold">{offer.location}</p>
        </div>
        <div>
          <p className="text-lp-text-subtle text-[9px] font-bold uppercase tracking-[0.5px]">
            Position
          </p>
          <p className="text-lp-text-heading text-[11px] font-semibold">{offer.position}</p>
        </div>
        <div>
          <p className="text-lp-text-subtle text-[9px] font-bold uppercase tracking-[0.5px]">
            Age Band
          </p>
          <p className="text-lp-text-heading text-[11px] font-semibold">{offer.ageBand}</p>
        </div>
        <div>
          <p className="text-lp-text-subtle text-[9px] font-bold uppercase tracking-[0.5px]">
            Deadline
          </p>
          <p className="text-lp-text-heading text-[11px] font-semibold">
            {offer.deadline}
          </p>
        </div>
      </div>
      <Link
        href={Routes.applyNow}
        className="btn-primary w-full !py-2 !text-[12px]"
      >
        Apply now
      </Link>
    </div>
  );
}
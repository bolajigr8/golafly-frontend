import Link from "next/link";

export interface MatchdayOffer {
  id: number;
  offerType: "matchday";
  countryCode: string;
  flag: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  featured: boolean;
  window: string;
  date: string;
  competition: string;
  competitionNote: string;
  seating: string;
  seatingNote: string;
  hospitality: string;
  hospitalityNote: string;
  venue: string;
  venueLocation: string;
  exclusivity: string;
  exclusivityNote: string;
  addOns: string;
  price: string;
  priceUnit: string;
  buttonText: string;
  buttonHref: string;
  includes: string[];
  matchdayBenefits: string[];
  image: string;
  imageLabel: string;
}

export function MatchdayCard({ offer }: { offer: MatchdayOffer }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-base">{offer.flag}</span>
            <span className="text-lp-text-heading text-[12px] font-bold">
              {offer.countryCode}
            </span>
            <div className="bg-[#eebc65] px-2.5 py-0.5 rounded-full">
              <span className="text-black text-[10px] font-extrabold uppercase tracking-[0.5px]">
                {offer.category}
              </span>
            </div>
          </div>
          <Link href={offer.buttonHref} className="block">
            <h3 className="text-lp-text-heading text-[17px] font-bold leading-tight truncate hover:text-brand-gold-main transition-colors cursor-pointer">
              {offer.title}
            </h3>
          </Link>
        </div>
        <div className="bg-lp-bg-card-alt border border-lp-border px-3 py-1 rounded-full shrink-0 ml-3">
          <span className="text-lp-text-muted text-[10px] uppercase tracking-[0.5px]">
            {offer.date}
          </span>
        </div>
      </div>

      <p className="text-lp-text-subtle text-[13px] leading-[1.5] mb-3 line-clamp-2">
        {offer.description}
      </p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3 py-3 border-t border-b border-lp-border mb-3">
        <div>
          <p className="text-brand-gold-main text-[10px] font-semibold uppercase tracking-[0.5px] mb-0.5">
            Competition
          </p>
          <p className="text-lp-text-heading text-[13px]">
            {offer.competition}{" "}
            <span className="text-lp-text-subtle text-[11px]">
              {offer.competitionNote}
            </span>
          </p>
        </div>
        <div>
          <p className="text-brand-gold-main text-[10px] font-semibold uppercase tracking-[0.5px] mb-0.5">
            Seating
          </p>
          <p className="text-lp-text-heading text-[13px]">{offer.seating}</p>
        </div>
        <div>
          <p className="text-brand-gold-main text-[10px] font-semibold uppercase tracking-[0.5px] mb-0.5">
            Venue
          </p>
          <p className="text-lp-text-heading text-[13px]">{offer.venue}</p>
          <p className="text-lp-text-subtle text-[11px]">
            {offer.venueLocation}
          </p>
        </div>
        <div>
          <p className="text-brand-gold-main text-[10px] font-semibold uppercase tracking-[0.5px] mb-0.5">
            Hospitality
          </p>
          <p className="text-lp-text-heading text-[13px]">
            {offer.hospitality}{" "}
            <span className="text-lp-text-subtle text-[11px]">
              {offer.hospitalityNote}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <Link
          href={offer.buttonHref}
          className="btn-primary !py-2 !px-5 !text-[13px]"
        >
          {offer.buttonText}
        </Link>
        <div className="flex items-baseline gap-1">
          <span className="text-brand-gold-main text-[11px] uppercase tracking-[0.3px]">
            From
          </span>
          <span className="text-lp-text-heading text-[20px] font-bold">
            {offer.price}
          </span>
          <span className="text-lp-text-subtle text-[12px]">
            {offer.priceUnit}
          </span>
        </div>
      </div>
    </div>
  );
}

export function MatchdayCardMobile({ offer }: { offer: MatchdayOffer }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <span>{offer.flag}</span>
        <span className="text-lp-text-heading text-[11px] font-bold">
          {offer.countryCode}
        </span>
        <div className="bg-[#eebc65] px-2 py-0.5 rounded-full">
          <span className="text-black text-[9px] font-extrabold uppercase">
            {offer.category}
          </span>
        </div>
        <div className="bg-lp-bg-card-alt border border-lp-border px-2 py-0.5 rounded-full ml-auto">
          <span className="text-lp-text-muted text-[9px] uppercase">
            {offer.date}
          </span>
        </div>
      </div>
      <Link href={offer.buttonHref} className="block mb-1">
        <h3 className="text-lp-text-heading text-[15px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>
      <p className="text-lp-text-subtle text-[11px] leading-[1.5] mb-3 line-clamp-2">
        {offer.description}
      </p>
      <div className="grid grid-cols-2 gap-3 py-2.5 border-t border-b border-lp-border mb-3">
        <div>
          <p className="text-brand-gold-main text-[9px] font-semibold uppercase tracking-[0.5px]">
            Competition
          </p>
          <p className="text-lp-text-heading text-[11px]">
            {offer.competition}
          </p>
        </div>
        <div>
          <p className="text-brand-gold-main text-[9px] font-semibold uppercase tracking-[0.5px]">
            Seating
          </p>
          <p className="text-lp-text-heading text-[11px]">{offer.seating}</p>
        </div>
        <div>
          <p className="text-brand-gold-main text-[9px] font-semibold uppercase tracking-[0.5px]">
            Venue
          </p>
          <p className="text-lp-text-heading text-[11px]">{offer.venue}</p>
        </div>
        <div>
          <p className="text-brand-gold-main text-[9px] font-semibold uppercase tracking-[0.5px]">
            Hospitality
          </p>
          <p className="text-lp-text-heading text-[11px]">
            {offer.hospitality}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-baseline gap-1">
          <span className="text-brand-gold-main text-[10px] uppercase">
            From
          </span>
          <span className="text-lp-text-heading text-[18px] font-bold">
            {offer.price}
          </span>
          <span className="text-lp-text-subtle text-[11px]">
            {offer.priceUnit}
          </span>
        </div>
      </div>
      <Link
        href={offer.buttonHref}
        className="btn-primary w-full !py-2 !text-[12px]"
      >
        {offer.buttonText}
      </Link>
    </div>
  );
}
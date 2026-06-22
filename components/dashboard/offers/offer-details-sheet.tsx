"use client";

import { BaseListSheet } from "@/components/shared/BaseListSheet";
import type { Offer } from "@/services/offers";
import { stripHtmlToText } from "@/lib/content-normalizers";

const labelClass =
  "text-dash-text-dim text-[10px] font-medium uppercase tracking-wider block mb-2";

export default function OfferDetailsSheet({
  offer,
  isOpen,
  onClose,
}: {
  offer: Offer | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!offer) return null;

  const descriptionText = stripHtmlToText(offer.description);

  return (
    <BaseListSheet
      isOpen={isOpen}
      onClose={onClose}
      headerLines={["View Offer"]}
    >
      <div className="flex flex-col h-full bg-dash-bg">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-xl bg-dash-surface border border-dash-border flex flex-shrink-0 items-center justify-center overflow-hidden">
                  {offer.icon_image ? (
                    <img src={offer.icon_image?.replace(/^http:\/\/localhost\//, "https://api.golafly.com/")} alt="" className="size-full object-cover" />
                  ) : (
                    <span className="text-2xl">🏟️</span>
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-dash-text mb-1">
                    {offer.title}
                  </h3>
                  <span className="text-dash-text-dim text-xs capitalize">
                    {offer.category_slug.replace(/_/g, " ")}
                  </span>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                  offer.status
                    ? "bg-dash-green/10 text-dash-green"
                    : "bg-dash-red/10 text-dash-red"
                }`}
              >
                {offer.status ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <span className={labelClass}>Category</span>
                <p className="text-sm font-medium text-dash-text capitalize">{offer.category_slug.replace(/_/g, " ")}</p>
              </div>
              <div>
                <span className={labelClass}>Deadline</span>
                <p className="text-sm font-medium text-dash-text">{offer.deadline || "Ongoing"}</p>
              </div>
              <div>
                <span className={labelClass}>Price</span>
                <p className="text-sm font-medium text-dash-gold font-bold">
                  {offer.price_from ? `${offer.price_currency} ${Number(offer.price_from).toLocaleString()}` : "Contact Us"}
                </p>
              </div>
            </div>
          </div>

          {/* Description Section */}
          {descriptionText && (
            <div className="space-y-2">
              <h4 className={labelClass}>Description</h4>
              <p className="text-dash-text leading-relaxed text-sm whitespace-pre-wrap">
                {descriptionText}
              </p>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
            {offer.season_label && (
              <DetailGridItem label="Season" value={offer.season_label} />
            )}
            {offer.country_code && (
              <DetailGridItem label="Country" value={offer.country_code} />
            )}
            {offer.deadline && (
              <DetailGridItem label="Deadline" value={new Date(offer.deadline).toLocaleDateString()} />
            )}
          </div>

          {/* Package Attributes */}
          {offer.details && Object.entries(offer.details).length > 0 && (
            <div className="space-y-4 pb-8">
              <h4 className={labelClass}>Package Attributes</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(offer.details).map(([key, value]) => (
                  <div key={key} className="bg-dash-surface rounded-xl border border-dash-border p-4 hover:border-dash-gold/30 transition-colors">
                    <span className="text-dash-text-dim text-[10px] font-bold uppercase tracking-wider block mb-2">
                      {key.replace(/_/g, " ")}
                    </span>
                    <div className="text-[14px] font-medium text-dash-text">
                      {Array.isArray(value) ? (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {value.map((item, i) => (
                            <span key={i} className="px-2 py-1 bg-dash-bg border border-dash-border rounded-lg text-[11px] font-semibold text-dash-text">
                              {String(item)}
                            </span>
                          ))}
                        </div>
                      ) : typeof value === "boolean" ? (
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${
                          value ? "bg-dash-green/10 text-dash-green" : "bg-dash-red/10 text-dash-red"
                        }`}>
                          <span className={`size-1.5 rounded-full ${value ? "bg-dash-green" : "bg-dash-red"}`}></span>
                          {value ? "Supported" : "No"}
                        </span>
                      ) : (
                        <span className="leading-relaxed">{String(value)}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Badges */}
          {offer.badges && offer.badges.length > 0 && (
            <div>
              <h4 className={labelClass}>Badges</h4>
              <div className="flex flex-wrap gap-2">
                {offer.badges.map((badge, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-dash-gold/10 text-dash-gold border border-dash-gold/20 rounded text-[11px] font-bold uppercase tracking-wider">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </BaseListSheet>
  );
}

function DetailGridItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-dash-text-dim text-[10px] font-medium uppercase tracking-wider mb-1.5">
        {label}
      </p>
      <p className="text-sm text-dash-text font-medium">{value}</p>
    </div>
  );
}

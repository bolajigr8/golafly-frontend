"use client";

import { BaseListSheet } from "@/components/shared/BaseListSheet";
import { type Academy } from "@/services/academy";
import { stripHtmlToText } from "@/lib/content-normalizers";

const labelClass =
  "text-dash-text-dim text-[10px] font-medium uppercase tracking-wider block mb-2";

interface AcademyDetailsSheetProps {
  academy: Academy | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AcademyDetailsSheet({
  academy,
  isOpen,
  onClose,
}: AcademyDetailsSheetProps) {
  if (!academy) return null;

  const descriptionText = stripHtmlToText(academy.description);

  return (
    <BaseListSheet
      isOpen={isOpen}
      onClose={onClose}
      headerLines={["Academy Overview"]}
    >
      <div className="flex flex-col h-full bg-dash-bg">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-xl bg-dash-surface border border-dash-border flex flex-shrink-0 items-center justify-center overflow-hidden">
                  {academy.primary_image_url ? (
                    <img src={academy.primary_image_url} alt={academy.name} className="size-full object-cover" />
                  ) : (
                    <span className="text-2xl">🏫</span>
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-dash-text mb-1">
                    {academy.name}
                  </h3>
                  <span className="text-dash-text-dim text-xs">
                    {academy.city}, {academy.country_name}
                  </span>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                  academy.status
                    ? "bg-dash-green/10 text-dash-green"
                    : "bg-dash-red/10 text-dash-red"
                }`}
              >
                {academy.status ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <span className={labelClass}>Location</span>
                <p className="text-sm font-medium text-dash-text">{academy.country_name} ({academy.country_code})</p>
              </div>
              <div>
                <span className={labelClass}>City</span>
                <p className="text-sm font-medium text-dash-text">{academy.city}</p>
              </div>
              <div>
                <span className={labelClass}>Price</span>
                <p className="text-sm font-medium text-dash-gold font-bold">
                  From {academy.price_currency} {Number(academy.price_from).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Header Image */}
          {academy.header_image_url && (
            <div className="space-y-2">
              <h4 className={labelClass}>Header Image</h4>
              <div className="rounded-lg overflow-hidden border border-dash-border">
                <img
                  src={academy.header_image_url.replace(/^http:\/\/localhost\//, "https://api.golafly.com/")}
                  alt="Header"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          )}

          {/* Description */}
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
            <DetailGridItem label="Duration" value={academy.duration_label || "N/A"} />
            <DetailGridItem label="Currency" value={academy.price_currency} />
            <DetailGridItem label="Age Range" value={`${academy.age_min} – ${academy.age_max} yrs`} />
            <DetailGridItem
              label="Accommodation"
              value={academy.has_accommodation ? "Available" : "Not Available"}
            />
            <DetailGridItem
              label="All Ages"
              value={academy.accepts_all_ages ? "Yes" : "No"}
            />
          </div>

          {/* Features */}
          {academy.features && (
            <div className="space-y-2">
              <h4 className={labelClass}>Features</h4>
              <div className="flex flex-wrap gap-2">
                {(Array.isArray(academy.features) ? academy.features : String(academy.features).split(",")).map((f, i) => (
                  <span key={i} className="px-2.5 py-1 bg-dash-gold/10 text-dash-gold border border-dash-gold/20 rounded text-[11px] font-bold uppercase tracking-wider">
                    {typeof f === "string" ? f.trim() : String(f)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Gallery */}
          {academy.images && academy.images.length > 0 && (
            <div className="space-y-2 pb-8">
              <div className="flex items-center justify-between">
                <h4 className={labelClass}>Gallery</h4>
                <span className="text-[10px] text-dash-text-dim font-bold">{academy.images.length} Assets</span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {academy.images.slice(0, 8).map((img, idx) => (
                  <div key={img.id || idx} className="relative aspect-square rounded border border-dash-border overflow-hidden group shadow-sm">
                    <img src={img.url} className="size-full object-cover transition-transform group-hover:scale-110" alt="" />
                    {idx === 7 && academy.images.length > 8 && (
                      <div className="absolute inset-0 bg-dash-bg/80 backdrop-blur-sm flex items-center justify-center text-[10px] font-black text-dash-gold uppercase">
                        +{academy.images.length - 8}
                      </div>
                    )}
                  </div>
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

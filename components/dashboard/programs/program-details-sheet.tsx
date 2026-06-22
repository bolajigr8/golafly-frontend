"use client";

import { BaseListSheet } from "@/components/shared/BaseListSheet";
import type { Program } from "@/services/programs";
import { stripHtmlToText } from "@/lib/content-normalizers";
import { MapPin, Calendar, Tag, CreditCard } from "lucide-react";

const labelClass =
  "text-dash-text-dim text-[10px] font-medium uppercase tracking-wider block mb-2";

export default function ProgramDetailsSheet({
  program,
  isOpen,
  onClose,
}: {
  program: Program | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!program) return null;
  const descriptionText = stripHtmlToText(program.description);

  return (
    <BaseListSheet
      isOpen={isOpen}
      onClose={onClose}
      headerLines={["View Program"]}
    >
      <div className="flex flex-col h-full bg-dash-bg">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-dash-text mb-2">
                  {program.title}
                </h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                  program.status
                    ? "bg-dash-green/10 text-dash-green"
                    : "bg-dash-red/10 text-dash-red"
                }`}
              >
                {program.status ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="grid grid-cols-2  gap-8">
              <DetailItem
                label="Location"
                value={program.location || "N/A"}
                icon={MapPin}
              />
              <DetailItem
                label="Category"
                value={program.program_category?.name || "N/A"}
                icon={Tag}
              />
              <DetailItem
                label="End Date"
                value={program.end_date || "N/A"}
                icon={Calendar}
              />
              <DetailItem
                label="Price"
                value={
                  program.price_from
                    ? `${program.price_currency} ${Number(program.price_from).toLocaleString()}`
                    : "Contact Us"
                }
                icon={CreditCard}
                highlight
              />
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

          {/* Details Section */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
            <DetailGridItem
              label="Category"
              value={program.program_category?.name || "N/A"}
            />
            <DetailGridItem
              label="Subcategory"
              value={program.program_subcategory?.name || "N/A"}
            />
            <DetailGridItem
              label="Start Date"
              value={
                program.start_date
                  ? new Date(program.start_date).toLocaleDateString()
                  : "N/A"
              }
            />
            <DetailGridItem
              label="End Date"
              value={
                program.end_date
                  ? new Date(program.end_date).toLocaleDateString()
                  : "N/A"
              }
            />
          </div>
          <div className="space-y-6 pb-8">
            {/* Brochure */}
            {program.brochure_url && (
              <div>
                <h4 className={labelClass}>Brochure</h4>
                <a
                  href={program.brochure_url.replace(
                    /^http:\/\/localhost\//,
                    "https://api.golafly.com/",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-dash-gold hover:underline"
                >
                  Open uploaded brochure (PDF)
                </a>
              </div>
            )}

            {/* Highlights */}
            {program.highlights && program.highlights.length > 0 && (
              <div>
                <h4 className={labelClass}>Highlights</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-dash-text">
                  {program.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Gallery */}
            {program.gallery && program.gallery.length > 0 && (
              <div>
                <h4 className={labelClass}>Gallery</h4>
                <div className="grid grid-cols-4 gap-2">
                  {program.gallery.map((img, idx) => (
                    <img
                      key={idx}
                      src={img.replace(
                        /^http:\/\/localhost\//,
                        "https://api.golafly.com/",
                      )}
                      alt={`Gallery ${idx}`}
                      className="w-full aspect-square object-cover rounded"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </BaseListSheet>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function DetailItem({
  label,
  value,
  icon: Icon,
  highlight,
}: {
  label: string;
  value: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  highlight?: boolean;
}) {
  return (
    <div>
      <span className="text-dash-text-dim text-[10px] font-medium uppercase tracking-widest block mb-1.5">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <Icon className="size-3.5 text-dash-gold" />
        <p
          className={`text-sm font-medium ${highlight ? "text-dash-gold font-bold" : "text-dash-text"}`}
        >
          {value}
        </p>
      </div>
    </div>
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

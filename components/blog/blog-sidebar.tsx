"use client";

import { Pencil } from "lucide-react";

interface BlogSidebarProps {
  tags: string[];
  activeTag: string | null;
  onTagClick: (tag: string) => void;
}

export default function BlogSidebar({
  tags,
  activeTag,
  onTagClick,
}: BlogSidebarProps) {
  return (
    <aside className="w-full lg:w-[320px] flex flex-col gap-10 shrink-0">
      {/* Popular Tags */}
      {tags.length > 0 && (
        <div className="flex flex-col gap-5">
          <h4 className="text-brand-gold text-[16px] font-semibold tracking-[1px] uppercase">
            POPULAR TAGS
          </h4>
          <div className="flex flex-wrap gap-[10px]">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => onTagClick(tag)}
                className={`text-[12px] px-[15px] py-[7px] rounded-full transition-colors ${
                  activeTag === tag
                    ? "bg-brand-gold text-black border border-brand-gold"
                    : "bg-blog-tag-bg border border-lp-border text-lp-text-subtle hover:border-lp-border-strong"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Subscribe */}
      <div className="flex flex-col gap-5">
        <h4 className="text-brand-gold text-[16px] font-semibold tracking-[1px] uppercase">
          SUBSCRIBE
        </h4>
        <p className="text-lp-text-muted text-[14px] leading-[21px]">
          Sign Up to Get the Latest Golafly Football Tips, News & Offers)
        </p>
        <div className="flex items-center bg-lp-bg-card rounded p-0.5">
          <input
            type="email"
            placeholder="Email to Subscribe"
            className="flex-1 bg-lp-bg-card text-lp-text placeholder:text-lp-text-subtle text-[14px] px-3 py-2.5 rounded focus:outline-none"
          />
          <div className="flex items-center justify-center size-8">
            <Pencil className="size-4 text-lp-text-subtle" />
          </div>
        </div>
        <button className="btn-primary w-full">Subscribe »</button>
      </div>
    </aside>
  );
}

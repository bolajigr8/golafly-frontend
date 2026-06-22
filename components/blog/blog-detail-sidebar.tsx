"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil, ChevronRight } from "lucide-react";

interface BlogDetailSidebarProps {
  popularPosts: { slug: string; title: string; date: string; image: string }[];
  tags: string[];
}

export default function BlogDetailSidebar({
  popularPosts,
  tags,
}: BlogDetailSidebarProps) {
  return (
    <aside className="w-full lg:w-[300px] flex flex-col gap-[18px] shrink-0">
      {/* Popular Articles */}
      <div className="bg-blog-sidebar-bg rounded p-3.5 flex flex-col gap-3.5">
        <h3 className="text-brand-gold text-[14px] font-bold tracking-[1px] uppercase">
          POPULAR ARTICLES
        </h3>
        <div className="flex flex-col gap-3.5">
          {popularPosts.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="flex flex-col gap-1.5"
            >
              <div className="relative h-[92px] rounded overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h4 className="text-lp-text-muted text-[14px] font-medium leading-[19.6px]">
                {article.title}
              </h4>
              <p className="text-lp-text-subtle text-[12px]">{article.date}</p>
            </Link>
          ))}
        </div>
        <div className="border-t border-lp-border pt-2.5 flex items-center gap-2">
          <Link
            href="/blog"
            className="text-lp-text-muted text-[14px] font-medium hover:text-lp-text-heading transition-colors"
          >
            View All
          </Link>
          <ChevronRight className="size-4 text-lp-text-muted" />
        </div>
      </div>

      {/* Popular Tags */}
      {tags.length > 0 && (
        <div className="bg-blog-sidebar-bg rounded p-3.5 flex flex-col gap-3.5">
          <h3 className="text-brand-gold text-[14px] font-bold tracking-[1px] uppercase">
            POPULAR TAGS
          </h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-blog-tag-bg text-blog-tag-text text-[12px] font-medium px-3 py-1.5 rounded-xl"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Subscribe */}
      <div className="bg-blog-sidebar-bg rounded p-3.5 flex flex-col gap-3">
        <h3 className="text-brand-gold text-[14px] font-bold tracking-[1px] uppercase">
          SUBSCRIBE
        </h3>
        <p className="text-blog-sidebar-text text-[14px] leading-[22.4px]">
          Sign Up to Get the Latest Golafly Football Tips, News & Offers)
        </p>
        <div className="flex items-center bg-lp-bg-alt rounded h-[39px] px-3">
          <input
            type="email"
            placeholder="Email to Subscribe"
            className="flex-1 bg-transparent text-lp-text placeholder:text-lp-text-subtle text-[14px] focus:outline-none"
          />
          <Pencil className="size-4 text-lp-text-subtle" />
        </div>
        <button className="btn-primary w-full">Subscribe »</button>
      </div>
    </aside>
  );
}

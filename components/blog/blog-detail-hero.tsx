import Image from "next/image";
import { Share2, ChevronRight } from "lucide-react";
import type { SanityBlogPostDetail } from "@/sanity/queries";

interface BlogDetailHeroProps {
  post: SanityBlogPostDetail;
}

export default function BlogDetailHero({ post }: BlogDetailHeroProps) {
  return (
    <div className="relative min-h-[340px] border-t border-b border-[rgba(239,230,216,0.1)] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={post.heroImage}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,20,16,0.18)] via-[rgba(15,20,16,0.35)] via-25% to-[rgba(15,20,16,0.62)]" />
      </div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center px-6 pt-8 pb-[30px] min-h-[340px]">
        {/* Title */}
        <h1 className="text-lp-text text-[32px] md:text-[48px] lg:text-[58px] font-semibold text-center leading-[1.15] tracking-[0.2px] max-w-[820px]">
          {post.title}
        </h1>

        {/* Meta & Share row */}
        <div className="w-full max-w-[1220px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-auto pt-16">
          {/* Meta badges */}
          <div className="flex flex-wrap gap-3 items-center">
            <span className="bg-lp-bg-deep text-lp-text-heading text-[13px] font-medium px-3 py-[7px] rounded">
              {post.category}
            </span>
            <span className="bg-[rgba(15,20,16,0.56)] text-lp-text text-[13px] font-medium px-3 py-[7px] rounded">
              {post.date}
            </span>
            <span className="bg-[rgba(15,20,16,0.56)] text-lp-text text-[13px] font-medium px-3 py-[7px] rounded">
              {post.author}
            </span>
            <span className="bg-[rgba(15,20,16,0.56)] text-lp-text text-[13px] font-medium px-3 py-[7px] rounded">
              {post.readTime}
            </span>
          </div>

          {/* Share */}
          <div className="flex items-center gap-2">
            <Share2 className="size-4 text-lp-text" />
            <span className="text-lp-text text-[13px] font-semibold">
              Inspire Others
            </span>
            <ChevronRight className="size-4 text-lp-text" />
          </div>
        </div>
      </div>
    </div>
  );
}

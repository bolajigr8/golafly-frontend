import Image from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { Routes } from "@/routes";
import type { SanityBlogPost } from "@/sanity/queries";

export default function BlogCard({
  post,
  showReadMore = false,
}: {
  post: SanityBlogPost;
  showReadMore?: boolean;
}) {
  return (
    <Link href={Routes.blogDetail(post.slug)} className="flex flex-col group">
      {/* Image */}
      <div className="relative h-[200px] rounded overflow-hidden mb-4">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute bottom-3 left-3 bg-[rgba(10,15,10,0.8)] px-2.5 py-1 rounded">
          <span className="text-lp-text-subtle text-[11px] font-semibold">
            {post.category}
          </span>
        </div>
      </div>
      {/* Content */}
      <h3 className="text-[#1a1a1a] text-[18px] font-semibold leading-[25.2px] mb-2 group-hover:text-[#8b6e35] transition-colors">
        {post.title}
      </h3>
      <p className="text-[#4b5563] text-[13px] leading-[19.5px] mb-3">
        {post.date}
      </p>
      <p className="text-[#6b7280] text-[14px] leading-[22.4px] line-clamp-2 mb-3">
        {post.description}
      </p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <MessageSquare className="size-3 text-[#6b7280]" />
          <span className="text-[#6b7280] text-[12px] font-medium">
            {post.comments}
          </span>
        </div>
        <span className="text-[#6b7280] text-[12px] font-medium">
          {post.commentDate}
        </span>
      </div>
      {showReadMore && (
        <div className="mt-4">
          <span className="inline-block bg-lp-bg-deep border border-lp-border-strong text-brand-gold text-[14px] px-[17px] py-[9px] rounded">
            Read More »
          </span>
        </div>
      )}
    </Link>
  );
}

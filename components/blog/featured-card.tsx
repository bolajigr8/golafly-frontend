import Image from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { Routes } from "@/routes";
import type { SanityBlogPost } from "@/sanity/queries";

export default function FeaturedCard({ post }: { post: SanityBlogPost }) {
  return (
    <Link href={Routes.blogDetail(post.slug)} className="flex flex-col group">
      {/* Image with overlay */}
      <div className="relative h-[240px] rounded overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-20% to-[rgba(0,0,0,0.85)] to-90%" />
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <div className="mb-3">
            <span className="border border-brand-gold/60 text-brand-gold text-[11px] font-semibold uppercase px-[11px] py-[5px] rounded-full">
              {post.category}
            </span>
          </div>
          <h3 className="text-lp-text-heading text-[20px] font-semibold leading-[26px] mb-2 group-hover:text-brand-gold transition-colors">
            {post.title}
          </h3>
          <p className="text-lp-text-muted text-[12px] leading-[18px]">
            {post.date}
          </p>
        </div>
      </div>
      {/* Below image */}
      <div className="py-4 flex flex-col gap-4">
        <p className="text-[#6b7280] text-[14px] leading-[22.4px] line-clamp-2">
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
      </div>
    </Link>
  );
}

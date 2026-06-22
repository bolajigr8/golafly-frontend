"use client";

import type { SanityBlogPostDetail } from "@/sanity/queries";
import BlogDetailHero from "@/components/blog/blog-detail-hero";
import BlogDetailArticle from "@/components/blog/blog-detail-article";
import BlogDetailSidebar from "@/components/blog/blog-detail-sidebar";

interface BlogDetailClientProps {
  post: SanityBlogPostDetail;
  popularPosts: { slug: string; title: string; date: string; image: string }[];
  tags: string[];
}

export default function BlogDetailClient({
  post,
  popularPosts,
  tags,
}: BlogDetailClientProps) {
  return (
    <div className="relative min-h-screen bg-blog-bg">
      <div className="relative max-w-[1440px] mx-auto pb-10">
        {/* Hero */}
        <BlogDetailHero post={post} />

        {/* Main Content + Sidebar */}
        <div className="flex flex-col lg:flex-row gap-[18px] justify-center max-w-[1200px] mx-auto pt-5 px-4">
          <BlogDetailArticle post={post} />
          <BlogDetailSidebar popularPosts={popularPosts} tags={tags} />
        </div>
      </div>
    </div>
  );
}

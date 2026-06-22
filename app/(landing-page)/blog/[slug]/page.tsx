import { notFound } from "next/navigation";
import {
  getBlogPostBySlug,
  getAllBlogSlugs,
  getPopularPosts,
  getTags,
} from "@/sanity/queries";
import BlogDetailClient from "./client";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const [post, popularPosts, tags] = await Promise.all([
    getBlogPostBySlug(slug),
    getPopularPosts(),
    getTags(),
  ]);
  if (!post) {
    notFound();
  }
  return (
    <BlogDetailClient post={post} popularPosts={popularPosts} tags={tags} />
  );
}

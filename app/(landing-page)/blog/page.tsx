// import BlogClient from "./client";
import {
  getFeaturedPosts,
  getMainPosts,
  getCategories,
  getTags,
} from "@/sanity/queries";
import BlogPageClient from "./clients";

export const revalidate = 60;

export default async function BlogPage() {
  const [featuredPosts, mainPosts, categories, tags] = await Promise.all([
    getFeaturedPosts(),
    getMainPosts(),
    getCategories(),
    getTags(),
  ]);

  return (
    <>
      <BlogPageClient
        featuredPosts={featuredPosts}
        mainPosts={mainPosts}
        categories={categories}
        tags={tags}
      />
      {/* <BlogClient
        featuredPosts={featuredPosts}
        mainPosts={mainPosts}
        categories={categories}
        tags={tags}
      /> */}
    </>
  );
}

import { sanityClient } from "./client";

// ─── Types (matching existing component interfaces) ───────────
export interface SanityBlogPost {
  id: number;
  slug: string;
  title: string;
  description: string;
  date: string;
  commentDate: string;
  comments: number;
  category: string;
  tags: string[];
  image: string;
  featured?: boolean;
}

export interface SanityArticleSection {
  _type: "articleSection";
  heading?: string;
  paragraphs: string[];
  image?: string;
}

export interface SanityVideoBlock {
  _type: "videoBlock";
  videoFileUrl?: string;
  videoUrl?: string;
  caption?: string;
}

export interface SanityQuoteBlock {
  _type: "quoteBlock";
  quote: string;
  author?: string;
  role?: string;
}

export interface SanityCalloutBlock {
  _type: "calloutBlock";
  calloutType: "info" | "warning" | "tip" | "note";
  title?: string;
  body: string;
}

export interface SanityTestimonialBlock {
  _type: "testimonialBlock";
  quote: string;
  authorName: string;
  role?: string;
  avatar?: string;
}

export interface SanityCtaBlock {
  _type: "ctaBlock";
  heading: string;
  description?: string;
  buttonText: string;
  buttonLink?: string;
  backgroundImage?: string;
}

export type SanitySection =
  | SanityArticleSection
  | SanityVideoBlock
  | SanityQuoteBlock
  | SanityCalloutBlock
  | SanityTestimonialBlock
  | SanityCtaBlock;

export interface SanityBlogPostDetail {
  id: number;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  date: string;
  author: string;
  readTime: string;
  heroImage: string;
  featuredImage: string;
  featuredCaption: string;
  likes: number;
  intro: string[];
  sections: SanitySection[];
}

// ─── GROQ Queries ─────────────────────────────────────────────
const blogPostFields = `
  "id": _id,
  "slug": slug.current,
  title,
  description,
  "date": coalesce(date, _createdAt),
  "commentDate": coalesce(date, _createdAt),
  "comments": coalesce(comments, 0),
  "category": category->title,
  "tags": coalesce(tags[]->title, []),
  "image": image.asset->url,
  "featured": coalesce(featured, false)
`;

const blogPostDetailFields = `
  "id": _id,
  "slug": slug.current,
  title,
  "category": category->title,
  "tags": coalesce(tags[]->title, []),
  "date": coalesce(date, _createdAt),
  "author": coalesce("By " + author, "By Golafly Team"),
  "readTime": coalesce(readTime, "5 min read"),
  "heroImage": heroImage.asset->url,
  "featuredImage": featuredImage.asset->url,
  featuredCaption,
  "likes": coalesce(likes, 0),
  intro,
  "sections": sections[]{
    _type,
    _type == "articleSection" => {
      heading,
      paragraphs,
      "image": image.asset->url
    },
    _type == "videoBlock" => {
      "videoFileUrl": videoFile.asset->url,
      videoUrl,
      caption
    },
    _type == "quoteBlock" => {
      quote,
      author,
      role
    },
    _type == "calloutBlock" => {
      calloutType,
      title,
      body
    },
    _type == "testimonialBlock" => {
      quote,
      authorName,
      role,
      "avatar": avatar.asset->url
    },
    _type == "ctaBlock" => {
      heading,
      description,
      buttonText,
      buttonLink,
      "backgroundImage": backgroundImage.asset->url
    }
  }
`;

// ─── Date Formatter ───────────────────────────────────────────
function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ─── Fetchers ─────────────────────────────────────────────────

export async function getFeaturedPosts(): Promise<SanityBlogPost[]> {
  const posts = await sanityClient.fetch(
    `*[_type == "blogPost" && featured == true] | order(date desc) {
      ${blogPostFields}
    }`,
  );
  return posts.map((p: SanityBlogPost) => ({
    ...p,
    date: formatDate(p.date),
    commentDate: formatDate(p.commentDate),
  }));
}

export async function getMainPosts(): Promise<SanityBlogPost[]> {
  const posts = await sanityClient.fetch(
    `*[_type == "blogPost" && featured != true] | order(date desc) {
      ${blogPostFields}
    }`,
  );
  return posts.map((p: SanityBlogPost) => ({
    ...p,
    date: formatDate(p.date),
    commentDate: formatDate(p.commentDate),
  }));
}

export async function getAllPosts(): Promise<SanityBlogPost[]> {
  const posts = await sanityClient.fetch(
    `*[_type == "blogPost"] | order(date desc) {
      ${blogPostFields}
    }`,
  );
  return posts.map((p: SanityBlogPost) => ({
    ...p,
    date: formatDate(p.date),
    commentDate: formatDate(p.commentDate),
  }));
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<SanityBlogPostDetail | null> {
  const post = await sanityClient.fetch(
    `*[_type == "blogPost" && slug.current == $slug][0] {
      ${blogPostDetailFields}
    }`,
    { slug },
  );
  if (!post) return null;
  return {
    ...post,
    date: formatDate(post.date),
  };
}

export async function getAllBlogSlugs(): Promise<string[]> {
  return sanityClient.fetch(`*[_type == "blogPost"].slug.current`);
}

export async function getPopularPosts(): Promise<
  { slug: string; title: string; date: string; image: string }[]
> {
  const posts = await sanityClient.fetch(
    `*[_type == "blogPost"] | order(likes desc)[0...3] {
      "slug": slug.current,
      title,
      "date": coalesce(date, _createdAt),
      "image": image.asset->url
    }`,
  );
  return posts.map(
    (p: { slug: string; title: string; date: string; image: string }) => ({
      ...p,
      date: formatDate(p.date),
    }),
  );
}

export async function getCategories(): Promise<string[]> {
  return sanityClient.fetch(
    `*[_type == "blogCategory"] | order(title asc) { "title": title }.title`,
  );
}

export async function getTags(): Promise<string[]> {
  return sanityClient.fetch(
    `*[_type == "blogTag"] | order(title asc) { "title": title }.title`,
  );
}

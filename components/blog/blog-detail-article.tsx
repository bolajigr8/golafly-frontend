import Image from "next/image";
import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import {
  Heart,
  Info,
  AlertTriangle,
  Lightbulb,
  StickyNote,
} from "lucide-react";
import type {
  SanityBlogPostDetail,
  SanitySection,
  SanityArticleSection,
  SanityVideoBlock,
  SanityQuoteBlock,
  SanityCalloutBlock,
  SanityTestimonialBlock,
  SanityCtaBlock,
} from "@/sanity/queries";

// ─── Block Renderers ──────────────────────────────────────────

function ArticleSectionBlock({ section }: { section: SanityArticleSection }) {
  return (
    <div className="flex flex-col gap-3">
      {section.heading && (
        <>
          <div className="py-3.5">
            <h2 className="text-lp-text-heading text-[18px] font-semibold leading-[24.3px]">
              {section.heading}
            </h2>
          </div>
          <div className="h-px bg-lp-border" />
        </>
      )}
      <div className="py-3">
        {section.paragraphs?.map((para, j) => (
          <p
            key={j}
            className="text-lp-text-subtle text-[14px] leading-[24.5px]"
          >
            {para}
          </p>
        ))}
      </div>
      {section.image && (
        <div className="relative h-[200px] md:h-[230px] rounded overflow-hidden">
          <Image
            src={section.image}
            alt={section.heading || "Article image"}
            fill
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}

function getEmbedUrl(url: string): string {
  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  if (ytMatch) return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`;
  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return url;
}

function VideoBlockRenderer({ block }: { block: SanityVideoBlock }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="relative w-full aspect-video rounded overflow-hidden bg-black">
        {block.videoFileUrl ? (
          <video
            src={block.videoFileUrl}
            controls
            className="w-full h-full object-contain"
          />
        ) : block.videoUrl ? (
          <iframe
            src={getEmbedUrl(block.videoUrl)}
            title={block.caption || "Video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        ) : null}
      </div>
      {block.caption && (
        <p className="text-lp-text-subtle text-[13px] italic text-center">
          {block.caption}
        </p>
      )}
    </div>
  );
}

function QuoteBlockRenderer({ block }: { block: SanityQuoteBlock }) {
  return (
    <blockquote className="border-l-4 border-brand-gold pl-5 py-3 my-2">
      <p className="text-lp-text text-[16px] leading-[28px] italic">
        &ldquo;{block.quote}&rdquo;
      </p>
      {(block.author || block.role) && (
        <footer className="mt-3 text-lp-text-subtle text-[13px]">
          {block.author && (
            <span className="font-semibold">{block.author}</span>
          )}
          {block.author && block.role && <span> — </span>}
          {block.role && <span>{block.role}</span>}
        </footer>
      )}
    </blockquote>
  );
}

const calloutStyles = {
  info: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-300 dark:border-blue-700",
    Icon: Info,
  },
  warning: {
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
    border: "border-yellow-300 dark:border-yellow-700",
    Icon: AlertTriangle,
  },
  tip: {
    bg: "bg-green-50 dark:bg-green-950/30",
    border: "border-green-300 dark:border-green-700",
    Icon: Lightbulb,
  },
  note: {
    bg: "bg-gray-50 dark:bg-gray-800/30",
    border: "border-gray-300 dark:border-gray-600",
    Icon: StickyNote,
  },
};

function CalloutBlockRenderer({ block }: { block: SanityCalloutBlock }) {
  const style = calloutStyles[block.calloutType] ?? calloutStyles.info;
  const { Icon } = style;
  return (
    <div className={`${style.bg} ${style.border} border rounded-lg p-5 my-2`}>
      <div className="flex items-start gap-3">
        <Icon className="size-5 shrink-0 mt-0.5 text-lp-text-muted" />
        <div className="flex flex-col gap-1">
          {block.title && (
            <p className="text-lp-text-heading text-[15px] font-semibold">
              {block.title}
            </p>
          )}
          <p className="text-lp-text-subtle text-[14px] leading-[22px]">
            {block.body}
          </p>
        </div>
      </div>
    </div>
  );
}

function TestimonialBlockRenderer({
  block,
}: {
  block: SanityTestimonialBlock;
}) {
  return (
    <div className="bg-lp-bg-deep rounded-lg p-6 my-2 flex gap-4 items-start">
      {block.avatar && (
        <div className="relative size-12 rounded-full overflow-hidden shrink-0">
          <Image
            src={block.avatar}
            alt={block.authorName}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-col gap-2">
        <p className="text-lp-text text-[15px] leading-[24px] italic">
          &ldquo;{block.quote}&rdquo;
        </p>
        <div className="text-[13px]">
          <span className="text-lp-text-heading font-semibold">
            {block.authorName}
          </span>
          {block.role && (
            <span className="text-lp-text-subtle"> — {block.role}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function CtaBlockRenderer({ block }: { block: SanityCtaBlock }) {
  return (
    <div className="relative rounded-lg overflow-hidden my-2">
      {block.backgroundImage && (
        <Image
          src={block.backgroundImage}
          alt=""
          fill
          className="object-cover"
        />
      )}
      <div
        className={`relative flex flex-col items-center text-center gap-4 p-10 ${block.backgroundImage ? "bg-black/60" : "bg-lp-bg-deep"}`}
      >
        <h3 className="text-lp-text-heading text-[22px] font-bold">
          {block.heading}
        </h3>
        {block.description && (
          <p className="text-lp-text-subtle text-[14px] leading-[22px] max-w-[500px]">
            {block.description}
          </p>
        )}
        {block.buttonLink ? (
          <a
            href={block.buttonLink}
            className="inline-block px-6 py-3 rounded text-black text-[15px] font-bold"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgb(223, 188, 107) 0%, rgb(208, 159, 62) 100%)",
            }}
          >
            {block.buttonText}
          </a>
        ) : (
          <span
            className="inline-block px-6 py-3 rounded text-black text-[15px] font-bold"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgb(223, 188, 107) 0%, rgb(208, 159, 62) 100%)",
            }}
          >
            {block.buttonText}
          </span>
        )}
      </div>
    </div>
  );
}

function SectionRenderer({ section }: { section: SanitySection }) {
  switch (section._type) {
    case "articleSection":
      return <ArticleSectionBlock section={section} />;
    case "videoBlock":
      return <VideoBlockRenderer block={section} />;
    case "quoteBlock":
      return <QuoteBlockRenderer block={section} />;
    case "calloutBlock":
      return <CalloutBlockRenderer block={section} />;
    case "testimonialBlock":
      return <TestimonialBlockRenderer block={section} />;
    case "ctaBlock":
      return <CtaBlockRenderer block={section} />;
    default:
      return null;
  }
}

// ─── Main Component ───────────────────────────────────────────

interface BlogDetailArticleProps {
  post: SanityBlogPostDetail;
}

export default function BlogDetailArticle({ post }: BlogDetailArticleProps) {
  return (
    <div className="bg-lp-bg-alt rounded flex-1 flex flex-col gap-4 p-[22px]">
      {/* Featured Image */}
      <div className="relative rounded overflow-hidden">
        <div className="relative h-[260px] md:h-[340px]">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,20,16,0.68)] to-[58%] to-transparent" />
          <div className="absolute bottom-[18px] left-[18px] max-w-[660px]">
            <p className="text-lp-text text-[20px] md:text-[26px] font-medium leading-[1.2]">
              {post.featuredCaption}
            </p>
          </div>
        </div>
      </div>

      {/* Meta Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2.5 items-center">
          <span className="bg-lp-bg-deep text-lp-text-heading text-[13px] font-medium px-3 py-[7px] rounded">
            {post.category}
          </span>
          <span className="text-lp-text-subtle text-[13px]">{post.date}</span>
          <span className="text-lp-text-subtle text-[13px]">{post.author}</span>
          <span className="text-lp-text-subtle text-[13px]">
            {post.readTime}
          </span>
        </div>
        <div className="flex gap-2.5 items-center">
          <button className="bg-[#3b5998] size-[30px] rounded flex items-center justify-center">
            <FaFacebookF className="size-4 text-lp-text-heading" />
          </button>
          <button className="bg-[#1da1f2] size-[30px] rounded flex items-center justify-center">
            <FaTwitter className="size-4 text-lp-text-heading" />
          </button>
          <button className="bg-[#25d366] size-[30px] rounded flex items-center justify-center">
            <FaWhatsapp className="size-4 text-lp-text-heading" />
          </button>
          <div className="bg-lp-bg-deep h-[30px] rounded flex items-center gap-1.5 px-2.5">
            <Heart className="size-4 text-lp-text" />
            <span className="text-lp-text text-[13px]">{post.likes}</span>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="flex flex-col gap-[22px] pt-1">
        {/* Intro */}
        <div className="py-3">
          {post.intro?.map((para, i) => (
            <p
              key={i}
              className="text-lp-text-subtle text-[14px] leading-[24.5px]"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Sections */}
        {post.sections?.map((section, i) => (
          <SectionRenderer key={i} section={section} />
        ))}
      </div>
    </div>
  );
}

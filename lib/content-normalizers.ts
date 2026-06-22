type RichTextLike =
  | string
  | null
  | undefined
  | {
      html?: unknown;
    };

export function getHtmlContent(value: RichTextLike): string {
  if (typeof value === "string") return value;
  if (
    value &&
    typeof value === "object" &&
    "html" in value &&
    typeof value.html === "string"
  ) {
    return value.html;
  }
  return "";
}

export function stripHtmlToText(value: RichTextLike): string {
  const html = getHtmlContent(value);
  if (!html) return "";

  return html
    // Empty paragraphs → single newline (visual spacing)
    .replace(/<p>\s*<\/p>/gi, "\n")
    // Closing block tags → newline to preserve paragraph structure
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/div>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<\/h[1-6]>/gi, "\n")
    // Line breaks
    .replace(/<br\s*\/?>/gi, "\n")
    // &nbsp; → regular space
    .replace(/&nbsp;/g, " ")
    // &amp; → &
    .replace(/&amp;/g, "&")
    // Strip all remaining HTML tags
    .replace(/<[^>]+>/g, "")
    // Collapse multiple spaces on the same line (but not newlines)
    .replace(/[^\S\n]+/g, " ")
    // Collapse 3+ consecutive newlines into 2 (max one blank line)
    .replace(/\n{3,}/g, "\n\n")
    // Trim each line
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .trim();
}

export function isHtmlLike(value: RichTextLike): boolean {
  const html = getHtmlContent(value);
  return html.includes("<");
}

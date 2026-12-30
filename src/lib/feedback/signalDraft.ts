/** Longest title a post takes */
export const MAX_POST_TITLE_LENGTH = 90;

/**
 * Suggest a post title from feedback someone sent: its first line, cut at a word
 */
export const suggestTitle = (content: string): string => {
  const firstLine = content.trim().split("\n")[0]!.trim();
  if (firstLine.length <= MAX_POST_TITLE_LENGTH) return firstLine;

  const cut = firstLine.slice(0, MAX_POST_TITLE_LENGTH - 3);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`;
};

/**
 * Suggest a post description: what the title leaves out, or nothing when the
 * title already says it all
 */
export const suggestDescription = (content: string): string => {
  const text = content.trim();
  return suggestTitle(text) === text ? "" : text;
};

/**
 * Keep typed text as text. A description that looks like HTML is rendered as
 * HTML, so one with a tag in it is escaped, line breaks included
 */
export const toPostDescription = (text: string): string => {
  const trimmed = text.trim();
  if (!/<[a-z]/i.test(trimmed)) return trimmed;

  const escaped = trimmed
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
  return `<p>${escaped}</p>`;
};

/** Whether the text was marked as possibly offensive when it came in */
export const isFlagged = (metadata: unknown): boolean =>
  (metadata as { flagged?: unknown } | null)?.flagged === true;

/** Page a widget sent feedback from, when it is a web address */
export const pageUrlOf = (metadata: unknown): string | null => {
  const url = (metadata as { pageUrl?: unknown } | null)?.pageUrl;
  return typeof url === "string" && /^https?:\/\//.test(url) ? url : null;
};

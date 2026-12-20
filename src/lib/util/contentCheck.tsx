import {
  contentCheckCodeOf,
  contentCheckCopy,
} from "@omnidotdev/providers/content-check";

import ContentCheckMessage from "@/components/core/ContentCheckMessage";

import type {
  ContentCheckCode,
  ContentKind,
} from "@omnidotdev/providers/content-check";
import type { ReactNode } from "react";

/** A toast for a content check outcome, in the app toaster's shape */
interface ContentCheckToast {
  title: string;
  description: ReactNode;
  duration: number;
}

/**
 * The toast for a content check outcome: the summary as the title, the next
 * step and the support link below it, kept until it is dismissed so the link
 * can be read and used
 */
export const contentCheckToast = (
  code: ContentCheckCode,
  kind: ContentKind = "text",
): ContentCheckToast => ({
  title: contentCheckCopy(code, { kind }).summary,
  description: (
    <ContentCheckMessage code={code} kind={kind} withSummary={false} />
  ),
  duration: Number.POSITIVE_INFINITY,
});

/**
 * The content check toast for a failed request when the content didn't pass
 * the check (or couldn't be checked), or `undefined` for any other failure, so
 * callers keep their own copy and internals never reach the screen. Reads the
 * GraphQL `extensions.code` and the upload route's `code`, older codes too
 */
export const contentCheckToastFor = (
  error: unknown,
  kind: ContentKind = "text",
): ContentCheckToast | undefined => {
  const code = contentCheckCodeOf(error);

  return code ? contentCheckToast(code, kind) : undefined;
};

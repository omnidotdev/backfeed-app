import {
  CONTENT_SUPPORT_MAILTO,
  contentCheckCopy,
} from "@omnidotdev/providers/content-check";

import type {
  ContentCheckCode,
  ContentKind,
} from "@omnidotdev/providers/content-check";

interface ContentCheckMessageProps {
  /** A refusal or an unavailable check */
  code: ContentCheckCode;
  /** What was checked, for the wording */
  kind?: ContentKind;
  /** Leave the summary out, for a toast whose title already says it */
  withSummary?: boolean;
}

/**
 * The shared content check message: what happened, what to do next, and on a
 * refusal the support address as a mail link. Names no service or reason
 */
const ContentCheckMessage = ({
  code,
  kind = "text",
  withSummary = true,
}: ContentCheckMessageProps) => {
  const copy = contentCheckCopy(code, { kind });

  return (
    <>
      {withSummary && `${copy.summary} `}
      {copy.nextStep}
      {copy.supportLead && copy.supportEmail && (
        <>
          {` ${copy.supportLead} `}
          <a
            href={CONTENT_SUPPORT_MAILTO}
            className="underline underline-offset-4"
          >
            {copy.supportEmail}
          </a>
          .
        </>
      )}
    </>
  );
};

export default ContentCheckMessage;

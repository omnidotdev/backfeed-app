import { Button } from "@omnidotdev/thornberry/button";
import { ConfirmDialog } from "@omnidotdev/thornberry/confirm-dialog";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { LuCopy, LuRefreshCw } from "react-icons/lu";

import DestructiveAction from "@/components/core/DestructiveAction";
import SectionContainer from "@/components/layout/SectionContainer";
import {
  useFeedbackIntakeQuery,
  useRemoveIntakeKeyMutation,
  useRotateIntakeKeyMutation,
} from "@/generated/graphql";
import { BASE_URL } from "@/lib/config/env.config";
import { feedbackIntakeOptions } from "@/lib/options/feedbackInbox";
import toaster from "@/lib/util/toaster";

interface Props {
  projectId: string;
  workspaceSlug: string;
  projectSlug: string;
}

/**
 * Turn the feedback widget on for a project, and copy the code that adds it to
 * a website.
 */
const FeedbackIntake = ({ projectId, workspaceSlug, projectSlug }: Props) => {
  const queryClient = useQueryClient();
  const [isTurningOff, setIsTurningOff] = useState(false);

  const { data } = useQuery(feedbackIntakeOptions({ projectId }));
  const intakeKey = data?.project?.intakeKey;

  const options = {
    onError: () =>
      toaster.error({
        title: "Could not update the widget",
        description: "Please try again.",
      }),
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: useFeedbackIntakeQuery.getKey({ projectId }),
      }),
  };
  const { mutate: rotate, isPending: isRotating } =
    useRotateIntakeKeyMutation(options);
  const { mutate: remove, isPending: isRemoving } =
    useRemoveIntakeKeyMutation(options);

  const snippet = `<script src="${BASE_URL}/widget.js" data-key="${intakeKey}" async></script>`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      toaster.success({ title: "Code copied" });
    } catch {
      toaster.error({ title: "Could not copy the code" });
    }
  };

  return (
    <SectionContainer
      title="Feedback widget"
      description="Collect feedback on your own website. It lands in a private inbox, and you choose what goes on the board."
    >
      <div className="flex items-center justify-between gap-4 rounded-lg border border-border-subtle p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-medium text-sm">Accept feedback</span>
          <span className="text-foreground-subtle text-sm">
            {intakeKey ? (
              <>
                On.{" "}
                <Link
                  to="/@{$workspaceSlug}/$projectSlug/~/inbox"
                  params={{ workspaceSlug, projectSlug }}
                  className="underline"
                >
                  Open the inbox
                </Link>
              </>
            ) : (
              "Off. Turn it on to get the code for your site."
            )}
          </span>
        </div>

        <Button
          size="sm"
          variant={intakeKey ? "outline" : "solid"}
          disabled={!data || isRotating || isRemoving}
          onClick={() =>
            intakeKey ? setIsTurningOff(true) : rotate({ projectId })
          }
        >
          {intakeKey ? "Turn off" : "Turn on"}
        </Button>
      </div>

      {intakeKey && (
        <div className="flex flex-col gap-3">
          <p className="text-sm">
            Paste this before the closing <code>&lt;/body&gt;</code> tag. The
            key can only send feedback, so it is safe in your page.
          </p>

          <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-3 text-xs">
            <code>{snippet}</code>
          </pre>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={copy}>
              <LuCopy className="size-4" />
              Copy code
            </Button>

            <DestructiveAction
              title="Replace the key?"
              description="The current code stops working on every site that uses it, until you paste in the new one. This cannot be undone."
              icon={LuRefreshCw}
              iconClassName="size-4"
              triggerLabel="Replace key"
              triggerProps={{
                variant: "outline",
                size: "sm",
                disabled: isRotating,
                "aria-label": "Replace key",
              }}
              action={{
                label: "Replace key",
                onClick: () => rotate({ projectId }),
              }}
            />
          </div>
        </div>
      )}

      <ConfirmDialog
        open={isTurningOff}
        onOpenChange={setIsTurningOff}
        title="Turn off the widget?"
        description="Sites using the current code stop sending feedback, and turning it on again makes a new key. Feedback already received stays."
        confirmLabel="Turn off"
        cancelLabel="Cancel"
        onConfirm={() => {
          remove({ projectId });
          setIsTurningOff(false);
        }}
      />
    </SectionContainer>
  );
};

export default FeedbackIntake;

import { Badge } from "@omnidotdev/thornberry/badge";
import { Button } from "@omnidotdev/thornberry/button";
import {
  ToggleGroupItem,
  ToggleGroupRoot,
} from "@omnidotdev/thornberry/toggle-group";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";

import SkeletonArray from "@/components/core/SkeletonArray";
import EmptyState from "@/components/layout/EmptyState";
import AddToBoardDialog from "@/components/project/AddToBoardDialog";
import {
  useDismissSignalMutation,
  useFeedbackInboxQuery,
  useFeedbackIntakeQuery,
  usePromoteSignalMutation,
  useRestoreSignalMutation,
} from "@/generated/graphql";
import { isFlagged, pageUrlOf } from "@/lib/feedback/signalDraft";
import { feedbackInboxOptions } from "@/lib/options/feedbackInbox";
import { contentCheckToastFor } from "@/lib/util/contentCheck";
import toaster from "@/lib/util/toaster";

import type { FeedbackInboxQuery } from "@/generated/graphql";

dayjs.extend(relativeTime);

type Signal = NonNullable<
  NonNullable<FeedbackInboxQuery["signals"]>["nodes"][number]
>;

type InboxStatus = "pending" | "rejected";

const TYPE_LABELS: Record<string, string> = {
  feedback: "Idea",
  bug: "Problem",
  question: "Question",
  praise: "Praise",
  review: "Review",
};

interface Props {
  /** Project whose inbox to show */
  projectId: string;
}

/**
 * Feedback sent to a project in private. An admin adds each one to the board or
 * dismisses it; a dismissed one can be put back.
 */
const FeedbackInbox = ({ projectId }: Props) => {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<InboxStatus>("pending");
  const [promoting, setPromoting] = useState<Signal | null>(null);

  const { data, isPending, isError } = useQuery({
    ...feedbackInboxOptions({ projectId, status }),
    select: (result) => result.signals,
  });

  const signals = (data?.nodes ?? []).filter((node): node is Signal => !!node);

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: useFeedbackInboxQuery
          .getKey({ projectId, status })
          .slice(0, 1),
      }),
      queryClient.invalidateQueries({
        queryKey: useFeedbackIntakeQuery.getKey({ projectId }),
      }),
    ]);

  const { mutate: restore, isPending: isRestoring } = useRestoreSignalMutation({
    onError: () => toaster.error({ title: "Could not put feedback back" }),
    onSettled: refresh,
  });

  const { mutate: dismiss, isPending: isDismissing } = useDismissSignalMutation(
    {
      onSuccess: (_result, { signalId }) =>
        toaster.success({
          title: "Feedback dismissed",
          action: { label: "Undo", onClick: () => restore({ signalId }) },
        }),
      onError: () => toaster.error({ title: "Could not dismiss feedback" }),
      onSettled: refresh,
    },
  );

  const { mutate: promote, isPending: isPromoting } = usePromoteSignalMutation({
    onSuccess: ({ promoteSignalToPost }) => {
      setPromoting(null);
      toaster.success(
        promoteSignalToPost?.merged
          ? {
              title: "Already on the board",
              description: "It was linked to the matching post.",
            }
          : { title: "Added to the board" },
      );
      // The board and its counts changed too
      queryClient.invalidateQueries();
    },
    onError: (error) => {
      toaster.error(
        contentCheckToastFor(error, "text") ?? {
          title: "Could not add it to the board",
          description: "Please try again.",
        },
      );
      refresh();
    },
  });

  return (
    <div className="flex flex-col gap-4">
      <ToggleGroupRoot
        aria-label="Show"
        value={[status]}
        onValueChange={({ value }) =>
          // NB: length check prevents deselecting a selected value
          value.length && setStatus(value[0] as InboxStatus)
        }
        variant="ghost"
        size="sm"
        className="self-start"
      >
        <ToggleGroupItem value="pending" className="px-3">
          To review
        </ToggleGroupItem>
        <ToggleGroupItem value="rejected" className="px-3">
          Dismissed
        </ToggleGroupItem>
      </ToggleGroupRoot>

      {isPending ? (
        <SkeletonArray count={3} className="h-28 w-full rounded-xl" />
      ) : isError ? (
        <EmptyState
          message="Feedback could not be loaded. Please try again."
          className="min-h-40"
        />
      ) : signals.length ? (
        <>
          <ul className="flex flex-col gap-3">
            {signals.map((signal) => {
              const pageUrl = pageUrlOf(signal.sourceMetadata);

              return (
                <li
                  key={signal.rowId}
                  className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-background p-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-foreground-subtle text-xs">
                    {signal.type && (
                      <Badge variant="outline">
                        {TYPE_LABELS[signal.type] ?? signal.type}
                      </Badge>
                    )}
                    {isFlagged(signal.sourceMetadata) && (
                      <Badge variant="destructive">May be offensive</Badge>
                    )}
                    <span>{dayjs(signal.createdAt).fromNow()}</span>
                    {pageUrl && (
                      <a
                        href={pageUrl}
                        target="_blank"
                        rel="noreferrer nofollow"
                        className="min-w-0 truncate underline"
                      >
                        {pageUrl.replace(/^https?:\/\//, "")}
                      </a>
                    )}
                  </div>

                  {isFlagged(signal.sourceMetadata) ? (
                    <details className="text-sm">
                      <summary className="cursor-pointer text-foreground-subtle">
                        Show message
                      </summary>
                      <p className="mt-2 whitespace-pre-wrap break-words">
                        {signal.rawContent}
                      </p>
                    </details>
                  ) : (
                    <p className="whitespace-pre-wrap break-words text-sm">
                      {signal.rawContent}
                    </p>
                  )}

                  <div className="flex justify-end gap-2">
                    {status === "pending" ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isDismissing}
                          onClick={() => dismiss({ signalId: signal.rowId })}
                        >
                          Dismiss
                        </Button>
                        <Button size="sm" onClick={() => setPromoting(signal)}>
                          Add to board
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={isRestoring}
                        onClick={() => restore({ signalId: signal.rowId })}
                      >
                        Put back
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {(data?.totalCount ?? 0) > signals.length && (
            <p className="text-center text-foreground-subtle text-sm">
              Showing the newest {signals.length} of {data?.totalCount}.
            </p>
          )}
        </>
      ) : (
        <EmptyState
          message={
            status === "pending"
              ? "Nothing to review. New feedback shows up here."
              : "Nothing dismissed."
          }
          className="min-h-40"
        />
      )}

      {promoting && (
        <AddToBoardDialog
          key={promoting.rowId}
          content={promoting.rawContent}
          isPending={isPromoting}
          onClose={() => setPromoting(null)}
          onSubmit={(post) =>
            promote({ input: { signalId: promoting.rowId, ...post } })
          }
        />
      )}
    </div>
  );
};

export default FeedbackInbox;

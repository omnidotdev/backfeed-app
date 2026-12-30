import { queryOptions } from "@tanstack/react-query";

import {
  useFeedbackInboxQuery,
  useFeedbackIntakeQuery,
} from "@/generated/graphql";

import type {
  FeedbackInboxQueryVariables,
  FeedbackIntakeQueryVariables,
} from "@/generated/graphql";

/** Feedback in a project's inbox, by status */
export const feedbackInboxOptions = (variables: FeedbackInboxQueryVariables) =>
  queryOptions({
    queryKey: useFeedbackInboxQuery.getKey(variables),
    queryFn: useFeedbackInboxQuery.fetcher(variables),
  });

/** A project's intake key (null while intake is off) and pending count */
export const feedbackIntakeOptions = (
  variables: FeedbackIntakeQueryVariables,
) =>
  queryOptions({
    queryKey: useFeedbackIntakeQuery.getKey(variables),
    queryFn: useFeedbackIntakeQuery.fetcher(variables),
  });

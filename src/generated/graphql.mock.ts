// @ts-nocheck
import * as Types from './generated';

import { graphql, type GraphQLResponseResolver, type RequestHandlerOptions } from 'msw'

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateAttachmentMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createAttachment }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateAttachmentMutation = (resolver: GraphQLResponseResolver<Types.CreateAttachmentMutation, Types.CreateAttachmentMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateAttachmentMutation, Types.CreateAttachmentMutationVariables>(
    'CreateAttachment',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteAttachmentMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { deleteAttachment }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteAttachmentMutation = (resolver: GraphQLResponseResolver<Types.DeleteAttachmentMutation, Types.DeleteAttachmentMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteAttachmentMutation, Types.DeleteAttachmentMutationVariables>(
    'DeleteAttachment',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateCommentMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createComment }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateCommentMutation = (resolver: GraphQLResponseResolver<Types.CreateCommentMutation, Types.CreateCommentMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateCommentMutation, Types.CreateCommentMutationVariables>(
    'CreateComment',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteCommentMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteComment }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteCommentMutation = (resolver: GraphQLResponseResolver<Types.DeleteCommentMutation, Types.DeleteCommentMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteCommentMutation, Types.DeleteCommentMutationVariables>(
    'DeleteComment',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockMarkAllNotificationsReadMutation(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { markAllNotificationsRead }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockMarkAllNotificationsReadMutation = (resolver: GraphQLResponseResolver<Types.MarkAllNotificationsReadMutation, Types.MarkAllNotificationsReadMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.MarkAllNotificationsReadMutation, Types.MarkAllNotificationsReadMutationVariables>(
    'MarkAllNotificationsRead',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockMarkNotificationsReadMutation(
 *   ({ query, variables }) => {
 *     const { ids } = variables;
 *     return HttpResponse.json({
 *       data: { markNotificationsRead }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockMarkNotificationsReadMutation = (resolver: GraphQLResponseResolver<Types.MarkNotificationsReadMutation, Types.MarkNotificationsReadMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.MarkNotificationsReadMutation, Types.MarkNotificationsReadMutationVariables>(
    'MarkNotificationsRead',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockChangePostStatusMutation(
 *   ({ query, variables }) => {
 *     const { postId, statusTemplateId, note } = variables;
 *     return HttpResponse.json({
 *       data: { changePostStatus }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockChangePostStatusMutation = (resolver: GraphQLResponseResolver<Types.ChangePostStatusMutation, Types.ChangePostStatusMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.ChangePostStatusMutation, Types.ChangePostStatusMutationVariables>(
    'ChangePostStatus',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateFeedbackMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createPost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateFeedbackMutation = (resolver: GraphQLResponseResolver<Types.CreateFeedbackMutation, Types.CreateFeedbackMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateFeedbackMutation, Types.CreateFeedbackMutationVariables>(
    'CreateFeedback',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeletePostMutation(
 *   ({ query, variables }) => {
 *     const { postId } = variables;
 *     return HttpResponse.json({
 *       data: { deletePost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeletePostMutation = (resolver: GraphQLResponseResolver<Types.DeletePostMutation, Types.DeletePostMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeletePostMutation, Types.DeletePostMutationVariables>(
    'DeletePost',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeletePostStatusChangeMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deletePostStatusChange }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeletePostStatusChangeMutation = (resolver: GraphQLResponseResolver<Types.DeletePostStatusChangeMutation, Types.DeletePostStatusChangeMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeletePostStatusChangeMutation, Types.DeletePostStatusChangeMutationVariables>(
    'DeletePostStatusChange',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdatePostMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updatePost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdatePostMutation = (resolver: GraphQLResponseResolver<Types.UpdatePostMutation, Types.UpdatePostMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdatePostMutation, Types.UpdatePostMutationVariables>(
    'UpdatePost',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdatePostStatusChangeMutation(
 *   ({ query, variables }) => {
 *     const { rowId, note } = variables;
 *     return HttpResponse.json({
 *       data: { updatePostStatusChange }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdatePostStatusChangeMutation = (resolver: GraphQLResponseResolver<Types.UpdatePostStatusChangeMutation, Types.UpdatePostStatusChangeMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdatePostStatusChangeMutation, Types.UpdatePostStatusChangeMutationVariables>(
    'UpdatePostStatusChange',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateProjectMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createProject }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateProjectMutation = (resolver: GraphQLResponseResolver<Types.CreateProjectMutation, Types.CreateProjectMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateProjectMutation, Types.CreateProjectMutationVariables>(
    'CreateProject',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteProjectMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteProject }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteProjectMutation = (resolver: GraphQLResponseResolver<Types.DeleteProjectMutation, Types.DeleteProjectMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteProjectMutation, Types.DeleteProjectMutationVariables>(
    'DeleteProject',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateProjectMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateProject }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateProjectMutation = (resolver: GraphQLResponseResolver<Types.UpdateProjectMutation, Types.UpdateProjectMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateProjectMutation, Types.UpdateProjectMutationVariables>(
    'UpdateProject',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateProjectLinkMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createProjectLink }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateProjectLinkMutation = (resolver: GraphQLResponseResolver<Types.CreateProjectLinkMutation, Types.CreateProjectLinkMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateProjectLinkMutation, Types.CreateProjectLinkMutationVariables>(
    'CreateProjectLink',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteProjectLinkMutation(
 *   ({ query, variables }) => {
 *     const { linkId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteProjectLink }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteProjectLinkMutation = (resolver: GraphQLResponseResolver<Types.DeleteProjectLinkMutation, Types.DeleteProjectLinkMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteProjectLinkMutation, Types.DeleteProjectLinkMutationVariables>(
    'DeleteProjectLink',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateProjectStatusConfigMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createProjectStatusConfig }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateProjectStatusConfigMutation = (resolver: GraphQLResponseResolver<Types.CreateProjectStatusConfigMutation, Types.CreateProjectStatusConfigMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateProjectStatusConfigMutation, Types.CreateProjectStatusConfigMutationVariables>(
    'CreateProjectStatusConfig',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteProjectStatusConfigMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteProjectStatusConfig }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteProjectStatusConfigMutation = (resolver: GraphQLResponseResolver<Types.DeleteProjectStatusConfigMutation, Types.DeleteProjectStatusConfigMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteProjectStatusConfigMutation, Types.DeleteProjectStatusConfigMutationVariables>(
    'DeleteProjectStatusConfig',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateProjectStatusConfigMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateProjectStatusConfig }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateProjectStatusConfigMutation = (resolver: GraphQLResponseResolver<Types.UpdateProjectStatusConfigMutation, Types.UpdateProjectStatusConfigMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateProjectStatusConfigMutation, Types.UpdateProjectStatusConfigMutationVariables>(
    'UpdateProjectStatusConfig',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDismissSignalMutation(
 *   ({ query, variables }) => {
 *     const { signalId } = variables;
 *     return HttpResponse.json({
 *       data: { dismissSignal }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDismissSignalMutation = (resolver: GraphQLResponseResolver<Types.DismissSignalMutation, Types.DismissSignalMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DismissSignalMutation, Types.DismissSignalMutationVariables>(
    'DismissSignal',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPromoteSignalMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { promoteSignalToPost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockPromoteSignalMutation = (resolver: GraphQLResponseResolver<Types.PromoteSignalMutation, Types.PromoteSignalMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.PromoteSignalMutation, Types.PromoteSignalMutationVariables>(
    'PromoteSignal',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRemoveIntakeKeyMutation(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { removeIntakeKey }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRemoveIntakeKeyMutation = (resolver: GraphQLResponseResolver<Types.RemoveIntakeKeyMutation, Types.RemoveIntakeKeyMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RemoveIntakeKeyMutation, Types.RemoveIntakeKeyMutationVariables>(
    'RemoveIntakeKey',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRestoreSignalMutation(
 *   ({ query, variables }) => {
 *     const { signalId } = variables;
 *     return HttpResponse.json({
 *       data: { restoreSignal }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRestoreSignalMutation = (resolver: GraphQLResponseResolver<Types.RestoreSignalMutation, Types.RestoreSignalMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RestoreSignalMutation, Types.RestoreSignalMutationVariables>(
    'RestoreSignal',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRotateIntakeKeyMutation(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { rotateIntakeKey }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRotateIntakeKeyMutation = (resolver: GraphQLResponseResolver<Types.RotateIntakeKeyMutation, Types.RotateIntakeKeyMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RotateIntakeKeyMutation, Types.RotateIntakeKeyMutationVariables>(
    'RotateIntakeKey',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateStatusTemplateMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createStatusTemplate }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateStatusTemplateMutation = (resolver: GraphQLResponseResolver<Types.CreateStatusTemplateMutation, Types.CreateStatusTemplateMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateStatusTemplateMutation, Types.CreateStatusTemplateMutationVariables>(
    'CreateStatusTemplate',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteStatusTemplateMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteStatusTemplate }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteStatusTemplateMutation = (resolver: GraphQLResponseResolver<Types.DeleteStatusTemplateMutation, Types.DeleteStatusTemplateMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteStatusTemplateMutation, Types.DeleteStatusTemplateMutationVariables>(
    'DeleteStatusTemplate',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateStatusTemplateMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateStatusTemplate }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateStatusTemplateMutation = (resolver: GraphQLResponseResolver<Types.UpdateStatusTemplateMutation, Types.UpdateStatusTemplateMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateStatusTemplateMutation, Types.UpdateStatusTemplateMutationVariables>(
    'UpdateStatusTemplate',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateUserMutation(
 *   ({ query, variables }) => {
 *     const { identityProviderId, username, name, email } = variables;
 *     return HttpResponse.json({
 *       data: { createUser }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateUserMutation = (resolver: GraphQLResponseResolver<Types.CreateUserMutation, Types.CreateUserMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateUserMutation, Types.CreateUserMutationVariables>(
    'CreateUser',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockSetNotificationPreferenceMutation(
 *   ({ query, variables }) => {
 *     const { postUpdates } = variables;
 *     return HttpResponse.json({
 *       data: { setNotificationPreference }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockSetNotificationPreferenceMutation = (resolver: GraphQLResponseResolver<Types.SetNotificationPreferenceMutation, Types.SetNotificationPreferenceMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.SetNotificationPreferenceMutation, Types.SetNotificationPreferenceMutationVariables>(
    'SetNotificationPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateVoteMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createVote }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateVoteMutation = (resolver: GraphQLResponseResolver<Types.CreateVoteMutation, Types.CreateVoteMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateVoteMutation, Types.CreateVoteMutationVariables>(
    'CreateVote',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteVoteMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteVote }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteVoteMutation = (resolver: GraphQLResponseResolver<Types.DeleteVoteMutation, Types.DeleteVoteMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteVoteMutation, Types.DeleteVoteMutationVariables>(
    'DeleteVote',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateVoteMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateVote }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateVoteMutation = (resolver: GraphQLResponseResolver<Types.UpdateVoteMutation, Types.UpdateVoteMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateVoteMutation, Types.UpdateVoteMutationVariables>(
    'UpdateVote',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCommentsQuery(
 *   ({ query, variables }) => {
 *     const { feedbackId, pageSize, after } = variables;
 *     return HttpResponse.json({
 *       data: { comments }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCommentsQuery = (resolver: GraphQLResponseResolver<Types.CommentsQuery, Types.CommentsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.CommentsQuery, Types.CommentsQueryVariables>(
    'Comments',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockFeedbackByIdQuery(
 *   ({ query, variables }) => {
 *     const { rowId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { post }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockFeedbackByIdQuery = (resolver: GraphQLResponseResolver<Types.FeedbackByIdQuery, Types.FeedbackByIdQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.FeedbackByIdQuery, Types.FeedbackByIdQueryVariables>(
    'FeedbackById',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockFeedbackByNumberQuery(
 *   ({ query, variables }) => {
 *     const { projectId, number, userId } = variables;
 *     return HttpResponse.json({
 *       data: { postByProjectIdAndNumber }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockFeedbackByNumberQuery = (resolver: GraphQLResponseResolver<Types.FeedbackByNumberQuery, Types.FeedbackByNumberQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.FeedbackByNumberQuery, Types.FeedbackByNumberQueryVariables>(
    'FeedbackByNumber',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockFeedbackInboxQuery(
 *   ({ query, variables }) => {
 *     const { projectId, status } = variables;
 *     return HttpResponse.json({
 *       data: { signals }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockFeedbackInboxQuery = (resolver: GraphQLResponseResolver<Types.FeedbackInboxQuery, Types.FeedbackInboxQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.FeedbackInboxQuery, Types.FeedbackInboxQueryVariables>(
    'FeedbackInbox',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockFeedbackIntakeQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { project, signals }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockFeedbackIntakeQuery = (resolver: GraphQLResponseResolver<Types.FeedbackIntakeQuery, Types.FeedbackIntakeQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.FeedbackIntakeQuery, Types.FeedbackIntakeQueryVariables>(
    'FeedbackIntake',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockMyNotificationPreferenceQuery(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { myNotificationPreference }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockMyNotificationPreferenceQuery = (resolver: GraphQLResponseResolver<Types.MyNotificationPreferenceQuery, Types.MyNotificationPreferenceQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.MyNotificationPreferenceQuery, Types.MyNotificationPreferenceQueryVariables>(
    'MyNotificationPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockNotificationsQuery(
 *   ({ query, variables }) => {
 *     const { limit } = variables;
 *     return HttpResponse.json({
 *       data: { myNotifications }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockNotificationsQuery = (resolver: GraphQLResponseResolver<Types.NotificationsQuery, Types.NotificationsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.NotificationsQuery, Types.NotificationsQueryVariables>(
    'Notifications',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockObserverQuery(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { observer }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockObserverQuery = (resolver: GraphQLResponseResolver<Types.ObserverQuery, Types.ObserverQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ObserverQuery, Types.ObserverQueryVariables>(
    'Observer',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPostReferencesQuery(
 *   ({ query, variables }) => {
 *     const { targetPostId } = variables;
 *     return HttpResponse.json({
 *       data: { postReferences }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockPostReferencesQuery = (resolver: GraphQLResponseResolver<Types.PostReferencesQuery, Types.PostReferencesQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.PostReferencesQuery, Types.PostReferencesQueryVariables>(
    'PostReferences',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPostsQuery(
 *   ({ query, variables }) => {
 *     const { projectId, after, pageSize, orderBy, excludedStatuses, search, userId, tagFilter } = variables;
 *     return HttpResponse.json({
 *       data: { posts }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockPostsQuery = (resolver: GraphQLResponseResolver<Types.PostsQuery, Types.PostsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.PostsQuery, Types.PostsQueryVariables>(
    'Posts',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPostsByRowIdsQuery(
 *   ({ query, variables }) => {
 *     const { rowIds } = variables;
 *     return HttpResponse.json({
 *       data: { posts }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockPostsByRowIdsQuery = (resolver: GraphQLResponseResolver<Types.PostsByRowIdsQuery, Types.PostsByRowIdsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.PostsByRowIdsQuery, Types.PostsByRowIdsQueryVariables>(
    'PostsByRowIds',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectQuery(
 *   ({ query, variables }) => {
 *     const { projectSlug, organizationId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { projects }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectQuery = (resolver: GraphQLResponseResolver<Types.ProjectQuery, Types.ProjectQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectQuery, Types.ProjectQueryVariables>(
    'Project',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectBySlugQuery(
 *   ({ query, variables }) => {
 *     const { slug, organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { projectBySlugAndOrganizationId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectBySlugQuery = (resolver: GraphQLResponseResolver<Types.ProjectBySlugQuery, Types.ProjectBySlugQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectBySlugQuery, Types.ProjectBySlugQueryVariables>(
    'ProjectBySlug',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectMetricsQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { project, votes, votes }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectMetricsQuery = (resolver: GraphQLResponseResolver<Types.ProjectMetricsQuery, Types.ProjectMetricsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectMetricsQuery, Types.ProjectMetricsQueryVariables>(
    'ProjectMetrics',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectStatusesQuery(
 *   ({ query, variables }) => {
 *     const { organizationId, isEnabled } = variables;
 *     return HttpResponse.json({
 *       data: { statusTemplates, projectStatusConfigs }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectStatusesQuery = (resolver: GraphQLResponseResolver<Types.ProjectStatusesQuery, Types.ProjectStatusesQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectStatusesQuery, Types.ProjectStatusesQueryVariables>(
    'ProjectStatuses',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectsQuery(
 *   ({ query, variables }) => {
 *     const { pageSize, offset, organizationId, search } = variables;
 *     return HttpResponse.json({
 *       data: { projects }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectsQuery = (resolver: GraphQLResponseResolver<Types.ProjectsQuery, Types.ProjectsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectsQuery, Types.ProjectsQueryVariables>(
    'Projects',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRecentFeedbackQuery(
 *   ({ query, variables }) => {
 *     const { organizationIds, after } = variables;
 *     return HttpResponse.json({
 *       data: { posts }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRecentFeedbackQuery = (resolver: GraphQLResponseResolver<Types.RecentFeedbackQuery, Types.RecentFeedbackQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.RecentFeedbackQuery, Types.RecentFeedbackQueryVariables>(
    'RecentFeedback',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRepliesQuery(
 *   ({ query, variables }) => {
 *     const { commentId, pageSize, after } = variables;
 *     return HttpResponse.json({
 *       data: { comments }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRepliesQuery = (resolver: GraphQLResponseResolver<Types.RepliesQuery, Types.RepliesQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.RepliesQuery, Types.RepliesQueryVariables>(
    'Replies',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockStatusBreakdownQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { posts }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockStatusBreakdownQuery = (resolver: GraphQLResponseResolver<Types.StatusBreakdownQuery, Types.StatusBreakdownQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.StatusBreakdownQuery, Types.StatusBreakdownQueryVariables>(
    'StatusBreakdown',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUnreadNotificationCountQuery(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { unreadNotificationCount }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUnreadNotificationCountQuery = (resolver: GraphQLResponseResolver<Types.UnreadNotificationCountQuery, Types.UnreadNotificationCountQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.UnreadNotificationCountQuery, Types.UnreadNotificationCountQueryVariables>(
    'UnreadNotificationCount',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUserQuery(
 *   ({ query, variables }) => {
 *     const { identityProviderId } = variables;
 *     return HttpResponse.json({
 *       data: { userByIdentityProviderId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUserQuery = (resolver: GraphQLResponseResolver<Types.UserQuery, Types.UserQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.UserQuery, Types.UserQueryVariables>(
    'User',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockWorkspaceQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { projects }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockWorkspaceQuery = (resolver: GraphQLResponseResolver<Types.WorkspaceQuery, Types.WorkspaceQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.WorkspaceQuery, Types.WorkspaceQueryVariables>(
    'Workspace',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockWorkspaceMetricsQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { projects, posts }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockWorkspaceMetricsQuery = (resolver: GraphQLResponseResolver<Types.WorkspaceMetricsQuery, Types.WorkspaceMetricsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.WorkspaceMetricsQuery, Types.WorkspaceMetricsQueryVariables>(
    'WorkspaceMetrics',
    resolver,
    options
  )

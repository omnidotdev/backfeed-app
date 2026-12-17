import { parse } from "graphql";
import { GraphQLClient, gql } from "graphql-request";

import { API_INTERNAL_GRAPHQL_URL } from "@/lib/config/env.config";
import gatekeeperOrg from "@/lib/config/gatekeeper";

import type { OgCardInput } from "./renderOgImage";

type OgProject = {
  name: string;
  description?: string | null;
  isPublic: boolean;
};

type OgFeedback = {
  title: string;
  description?: string | null;
  number: number;
  statusTemplate?: { displayName?: string | null } | null;
};

const OG_PROJECT_QUERY = `
  query OgProject($slug: String!, $organizationId: UUID!) {
    projectBySlugAndOrganizationId(slug: $slug, organizationId: $organizationId) {
      name
      description
      isPublic
    }
  }
`;

const OG_FEEDBACK_QUERY = `
  query OgFeedback($slug: String!, $organizationId: UUID!, $number: Int!) {
    projectBySlugAndOrganizationId(slug: $slug, organizationId: $organizationId) {
      posts(condition: { number: $number }, first: 1) {
        nodes {
          title
          description
          number
          statusTemplate {
            displayName
          }
        }
      }
    }
  }
`;

/**
 * Resolve an organization id from its workspace slug, or null when unknown.
 */
const resolveOrganizationId = async (slug: string): Promise<string | null> => {
  try {
    // handles are stored lowercase
    const org = await gatekeeperOrg.fetchOrganizationBySlug(slug.toLowerCase());
    return org?.id ?? null;
  } catch {
    return null;
  }
};

const fetchProject = async (
  slug: string,
  organizationId: string,
): Promise<OgProject | null> => {
  try {
    const client = new GraphQLClient(API_INTERNAL_GRAPHQL_URL!, {
      headers: { "Content-Type": "application/json" },
    });
    const document = parse(gql`${OG_PROJECT_QUERY}`);
    const data = await client.request<{
      projectBySlugAndOrganizationId?: OgProject | null;
    }>(document, { slug, organizationId });
    return data.projectBySlugAndOrganizationId ?? null;
  } catch {
    return null;
  }
};

const fetchFeedback = async (
  slug: string,
  organizationId: string,
  number: number,
): Promise<OgFeedback | null> => {
  try {
    const client = new GraphQLClient(API_INTERNAL_GRAPHQL_URL!, {
      headers: { "Content-Type": "application/json" },
    });
    const document = parse(gql`${OG_FEEDBACK_QUERY}`);
    const data = await client.request<{
      projectBySlugAndOrganizationId?: {
        posts: { nodes: OgFeedback[] };
      } | null;
    }>(document, { slug, organizationId, number });
    return data.projectBySlugAndOrganizationId?.posts.nodes[0] ?? null;
  } catch {
    return null;
  }
};

/**
 * Resolve what a project's card renders, or null when the project is unknown.
 * @param workspaceSlug - Workspace slug.
 * @param projectSlug - Project slug.
 */
export const loadProjectCardInput = async (
  workspaceSlug: string,
  projectSlug: string,
): Promise<OgCardInput | null> => {
  const organizationId = await resolveOrganizationId(workspaceSlug);
  if (!organizationId) return null;

  const project = await fetchProject(projectSlug, organizationId);
  if (!project) return null;

  return {
    title: project.name,
    description: project.description,
    workspaceSlug,
  };
};

/**
 * Resolve what a feedback post's card renders, or null when the post is
 * unknown.
 * @param workspaceSlug - Workspace slug.
 * @param projectSlug - Project slug.
 * @param numberParam - The post's number, as it appears in the URL.
 */
export const loadFeedbackCardInput = async (
  workspaceSlug: string,
  projectSlug: string,
  numberParam: string,
): Promise<OgCardInput | null> => {
  const number = Number(numberParam);
  if (!Number.isInteger(number)) return null;

  const organizationId = await resolveOrganizationId(workspaceSlug);
  if (!organizationId) return null;

  const feedback = await fetchFeedback(projectSlug, organizationId, number);
  if (!feedback) return null;

  const status = feedback.statusTemplate?.displayName;

  return {
    title: feedback.title,
    description: feedback.description,
    workspaceSlug,
    eyebrow: status ? `#${feedback.number} · ${status}` : `#${feedback.number}`,
  };
};

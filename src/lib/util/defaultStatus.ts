import type { ProjectStatusesQuery } from "@/generated/graphql";

type StatusTemplate = NonNullable<
  NonNullable<ProjectStatusesQuery["statusTemplates"]>["nodes"][number]
>;

/** Seeded template name used as the fallback default. */
const OPEN_STATUS_NAME = "open";

/**
 * The status a new post in `projectId` starts in: the project's enabled
 * `isDefault` config, else the `open` template, else the first template (the
 * query orders templates by sort order). Mirrors the API's
 * `resolveDefaultStatusTemplateId`, which rejects a non-admin post filed into
 * any other status, so the two must stay in sync.
 */
const resolveDefaultStatus = (
  data: ProjectStatusesQuery | undefined,
  projectId: string | undefined,
): StatusTemplate | undefined => {
  const templates = (data?.statusTemplates?.nodes ?? []).filter(
    (template): template is StatusTemplate => template != null,
  );

  const defaultConfig = projectId
    ? data?.projectStatusConfigs?.nodes.find(
        (config) =>
          config?.projectId === projectId &&
          config.isDefault &&
          config.isEnabled !== false,
      )
    : undefined;

  const configured =
    defaultConfig &&
    templates.find(
      (template) => template.rowId === defaultConfig.statusTemplateId,
    );

  return (
    configured ??
    templates.find((template) => template.name === OPEN_STATUS_NAME) ??
    templates[0]
  );
};

export default resolveDefaultStatus;

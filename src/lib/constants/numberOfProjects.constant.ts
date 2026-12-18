/**
 * The maximum number of projects a free-tier workspace can create.
 */
// FALLBACK ONLY -- source of truth is Omni API plan_feature; mirrors the catalog free tier max_projects
// catalog-snapshot: backfeed max_projects (omni-api planConfigs.ts)
const MAX_NUMBER_OF_PROJECTS = 2;

export default MAX_NUMBER_OF_PROJECTS;

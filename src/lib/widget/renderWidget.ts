import source from "./widget.js?raw";

/**
 * The widget script, pointed at this deployment's API, so a self-hosted
 * Backfeed serves a widget that reports to itself
 */
const renderWidget = ({
  apiUrl,
  homeUrl,
}: {
  apiUrl: string;
  homeUrl: string;
}): string =>
  source
    .replace("__INTAKE_URL__", () =>
      JSON.stringify(`${apiUrl}/intake/feedback`),
    )
    .replace("__MATCHES_URL__", () =>
      JSON.stringify(`${apiUrl}/intake/matches`),
    )
    .replace("__HOME_URL__", () => JSON.stringify(homeUrl));

export default renderWidget;

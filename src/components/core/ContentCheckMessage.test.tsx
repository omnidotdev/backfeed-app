import { afterEach, describe, expect, it } from "bun:test";

import { cleanup, render, screen } from "@testing-library/react";

import ContentCheckMessage from "./ContentCheckMessage";

describe("ContentCheckMessage", () => {
  afterEach(() => cleanup());

  it("says the image didn't pass and links support by mail", () => {
    render(<ContentCheckMessage code="content_refused" kind="image" />);

    expect(
      screen.getByText(/This image didn't pass Omni's content check\./),
    ).toBeInTheDocument();
    expect(screen.getByText(/Try a different image\./)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "support@omni.dev" }),
    ).toHaveAttribute("href", "mailto:support@omni.dev");
  });

  it("leaves the summary out when a toast title already says it", () => {
    render(
      <ContentCheckMessage
        code="content_refused"
        kind="text"
        withSummary={false}
      />,
    );

    expect(screen.queryByText(/content check\./)).not.toBeInTheDocument();
    expect(screen.getByText(/Try different wording\./)).toBeInTheDocument();
  });

  it("asks to try again when the check is unavailable, with no support line", () => {
    render(<ContentCheckMessage code="screening_unavailable" kind="text" />);

    expect(
      screen.getByText(/This text couldn't be checked right now\./),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});

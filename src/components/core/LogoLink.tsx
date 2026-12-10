import { LogoLockup } from "@omnidotdev/thornberry/logo-lockup";
import { Link, useRouteContext } from "@tanstack/react-router";

import app from "@/lib/config/app.config";

import type { ComponentProps } from "react";

interface Props extends ComponentProps<"div"> {
  /** Width of the image */
  width: number;
}

/**
 * Navigation link that displays the Backfeed logo. Routes to the home page.
 */
const LogoLink = ({ width, className, ...rest }: Props) => {
  const { session } = useRouteContext({ from: "__root__" });

  return (
    <Link to={session ? "/dashboard" : "/"}>
      <LogoLockup
        className={className}
        name={app.name}
        logo={
          // Synced catalog mark (`bun brand:sync`). The kit's square canvas
          // pads the wide mark, so crop it to the mark's 2:1 box
          <img
            src="/brand/mark.svg"
            alt={`${app.name} logo`}
            width={width}
            height={width / 2}
            className="object-cover"
          />
        }
        {...rest}
      />
    </Link>
  );
};

export default LogoLink;

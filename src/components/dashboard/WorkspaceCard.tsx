import {
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
} from "@omnidotdev/thornberry/avatar";
import { Skeleton } from "@omnidotdev/thornberry/skeleton";
import { HiOutlineFolder } from "react-icons/hi2";
import { LuBuilding2, LuChevronRight, LuUser } from "react-icons/lu";

import cn from "@/lib/utils";

import type { ComponentProps } from "react";

/**
 * Workspace/org data shape for display purposes.
 * Organization data comes from JWT claims, not a local database table.
 */
interface WorkspaceData {
  rowId?: string;
  name?: string;
  slug?: string;
  organizationId?: string;
  type?: "personal" | "team";
  logo?: string | null;
  projects?: {
    totalCount?: number;
  };
}

interface Props extends ComponentProps<"div"> {
  /** Workspace details. */
  workspace: Partial<WorkspaceData>;
}

/**
 * Workspace card.
 */
const WorkspaceCard = ({ workspace, className, ...rest }: Props) => {
  // Undefined while the count loads
  const projectCount = workspace?.projects?.totalCount;
  const isPersonal = workspace?.type === "personal";

  return (
    <div
      className={cn(
        "relative flex h-full cursor-pointer flex-col justify-between rounded-xl border border-border-subtle bg-background p-5 transition-all group-hover:border-neutral-400 group-hover:bg-neutral-50 group-hover:shadow-[0_4px_12px_-2px_oklch(0_0_0/0.08)] dark:group-hover:border-neutral-500 dark:group-hover:bg-neutral-800/50",
        className,
      )}
      {...rest}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-2.5">
          <AvatarRoot size="sm" className="mt-0.5 shrink-0">
            <AvatarImage
              src={workspace.logo ?? undefined}
              alt={workspace.name}
            />
            <AvatarFallback className="font-semibold uppercase">
              {workspace.name?.[0]?.toUpperCase()}
            </AvatarFallback>
          </AvatarRoot>

          {/* full remaining width so long names wrap normally instead of being
              squished into a narrow column beside the badge */}
          <span className="min-w-0 flex-1 break-words font-semibold text-base leading-snug">
            {workspace.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-foreground-subtle text-sm">
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-xs",
              isPersonal
                ? "border-neutral-300 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
                : "border-blue-300 text-blue-600 dark:border-blue-800 dark:text-blue-400",
            )}
          >
            {isPersonal ? (
              <LuUser className="size-3" />
            ) : (
              <LuBuilding2 className="size-3" />
            )}
            {isPersonal ? "Personal" : "Team"}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <HiOutlineFolder className="size-4 shrink-0" />
            {projectCount === undefined ? (
              <Skeleton className="h-4 w-16" />
            ) : (
              <>
                {projectCount} {projectCount === 1 ? "project" : "projects"}
              </>
            )}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end text-foreground-subtle transition-all group-hover:translate-x-0.5 group-hover:text-foreground">
        <LuChevronRight className="size-4" />
      </div>
    </div>
  );
};

export default WorkspaceCard;

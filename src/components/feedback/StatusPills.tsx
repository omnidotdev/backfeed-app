import cn from "@/lib/utils";

export interface StatusPillOption {
  rowId: string | undefined;
  displayName: string | null | undefined;
  color: string | null | undefined;
}

interface Props {
  /** Statuses to choose between. */
  statuses: StatusPillOption[];
  /** Currently selected status rowId. */
  value: string | undefined;
  /** Called with the rowId of the status the user picked. */
  onValueChange: (rowId: string | undefined) => void;
  /** Disable every pill. */
  disabled?: boolean;
}

/**
 * Single-select row of status pills, each showing its status color.
 */
const StatusPills = ({ statuses, value, onValueChange, disabled }: Props) => (
  <div role="radiogroup" className="flex flex-wrap gap-1.5">
    {statuses.map((status) => {
      const isSelected = status.rowId === value;

      return (
        <button
          key={status.rowId}
          type="button"
          role="radio"
          aria-checked={isSelected}
          disabled={disabled}
          onClick={() => onValueChange(status.rowId)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50",
            isSelected
              ? "border-transparent bg-muted font-medium"
              : "border-border-subtle text-muted-foreground hover:bg-muted/60",
          )}
        >
          <span
            className="size-2.5 shrink-0 rounded-full"
            style={{
              backgroundColor: status.color ?? "var(--colors-neutral-400)",
            }}
          />
          {status.displayName}
        </button>
      );
    })}
  </div>
);

export default StatusPills;

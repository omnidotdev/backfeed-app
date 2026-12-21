/**
 * Keyboard shortcuts, in the TanStack Hotkeys binding format. Surfaced in the
 * UI via the `Kbd` hint chip and the command palette so the app is discoverable
 * and keyboard-driven.
 */
export const Hotkeys = {
  /** Open the command palette. */
  CommandPalette: "Mod+K",
  /** Create a feedback post (on a project board). */
  CreatePost: "C",
  /** Create a project. */
  CreateProject: "Mod+P",
  /** Cycle the project board view (List, Grid, Roadmap). */
  CycleView: "V",
  /** Focus the feedback search input. */
  FocusSearch: "/",
  /** Toggle the color theme. */
  ToggleTheme: "T",
} as const;

export type Hotkeys = (typeof Hotkeys)[keyof typeof Hotkeys];

/** Human-facing label for a hotkey, for `Kbd` hints (e.g. "⌘K", "C"). */
export const hotkeyLabel = (hotkey: Hotkeys): string =>
  hotkey
    .replace(/\bmod\b/gi, "⌘")
    .split("+")
    .map((part) => (part.length === 1 ? part.toUpperCase() : part))
    .join("");

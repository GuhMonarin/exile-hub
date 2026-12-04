/** Tool registry contracts (GEMINI.md §5). Extends the spec contract with `phase` and `dataKinds`. */

export type ToolStatus = "planned" | "beta" | "available" | "blocked" | "deprecated";

export type ToolCategory =
  | "hub"
  | "utilities"
  | "campaign"
  | "core"
  | "database"
  | "economy"
  | "trade"
  | "crafting"
  | "builds"
  | "endgame"
  | "filters"
  | "community"
  | "ai"
  | "desktop";

/** M = manual/local, D = versioned data w/ verified license, P = approved external provider, O = official OAuth, L = external link */
export type DataKind = "M" | "D" | "P" | "O" | "L";

export interface ToolDefinition {
  id: string;
  slug: string;
  category: ToolCategory;
  titleKey: string;
  descriptionKey: string;
  status: ToolStatus;
  route?: string;
  externalUrl?: string;
  requiresAuth: boolean;
  /** Roadmap phase (docs/ROADMAP.md) in which the tool is scheduled. */
  phase: number;
  dataKinds: readonly DataKind[];
}

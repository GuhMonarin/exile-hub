import type { ToolDefinition } from "./types";

type Row = [
  id: string,
  slug: string,
  category: ToolDefinition["category"],
  phase: number,
  data: ToolDefinition["dataKinds"],
  requiresAuth?: boolean,
];

/**
 * Single source of truth for the tool catalog (GEMINI.md §4).
 * IDs are PERMANENT. Every tool starts as `planned`; only flip a status
 * after the tool's Definition of Done is met (GEMINI.md §7) with evidence.
 * Titles/descriptions are i18n keys (`tools.<id>.title|description`); the
 * message files arrive in Phase 1.
 */
const rows: Row[] = [
  ["HUB-01", "tool-directory", "hub", 1, ["L"]],
  ["HUB-02", "dashboard", "hub", 1, ["M"]],
  ["HUB-03", "global-search", "hub", 1, ["M"]],
  ["HUB-04", "feedback-status", "hub", 1, ["M"]],
  ["UTIL-01", "currency-converter", "utilities", 2, ["M", "P"]],
  ["UTIL-02", "farm-calculator", "utilities", 2, ["M"]],
  ["UTIL-03", "weapon-comparator", "utilities", 2, ["M"]],
  ["UTIL-04", "resistance-calculator", "utilities", 2, ["M"]],
  ["UTIL-05", "probability-calculator", "utilities", 2, ["M"]],
  ["UTIL-06", "regex-builder", "utilities", 2, ["M"]],
  ["CAMP-01", "campaign-checklist", "campaign", 3, ["D", "M"]],
  ["CAMP-02", "leveling-planner", "campaign", 3, ["M"]],
  ["CAMP-03", "character-journal", "campaign", 3, ["M"]],
  ["CORE-01", "optional-account", "core", 4, [], true],
  ["DATA-01", "encyclopedia", "database", 5, ["D"]],
  ["DATA-02", "patch-notes", "database", 5, ["D", "L"]],
  ["DATA-03", "item-inspector", "database", 5, ["M", "D"]],
  ["ECON-01", "market-overview", "economy", 6, ["P", "O"]],
  ["ECON-02", "history-watchlist", "economy", 6, ["P", "O"]],
  ["ECON-03", "economy-scanner", "economy", 6, ["P", "O"]],
  ["ECON-04", "alerts", "economy", 6, ["P", "O"], true],
  ["ECON-05", "portfolio", "economy", 7, ["M", "P"]],
  ["ECON-06", "farm-journal", "economy", 7, ["M"]],
  ["ECON-07", "farm-advisor", "economy", 7, ["M", "P"]],
  ["TRADE-01", "trade-helper", "trade", 8, ["M", "L"]],
  ["TRADE-02", "price-check", "trade", 8, ["M", "P"]],
  ["CRAFT-01", "craft-cost-planner", "crafting", 9, ["M"]],
  ["CRAFT-02", "mod-explorer", "crafting", 9, ["D"]],
  ["CRAFT-03", "craft-simulator", "crafting", 9, ["D"]],
  ["CRAFT-04", "craft-optimizer", "crafting", 9, ["D", "P"]],
  ["BUILD-01", "build-library", "builds", 10, ["M", "D"]],
  ["BUILD-02", "passive-tree", "builds", 10, ["D"]],
  ["BUILD-03", "build-import-export", "builds", 10, ["D"]],
  ["BUILD-04", "gear-planner", "builds", 10, ["D"]],
  ["BUILD-05", "build-doctor", "builds", 11, ["D", "P"]],
  ["BUILD-06", "theorycraft-engine", "builds", 11, ["D"]],
  ["END-01", "atlas-planner", "endgame", 12, ["D"]],
  ["END-02", "waystone-inspector", "endgame", 12, ["M", "D"]],
  ["END-03", "boss-planner", "endgame", 12, ["M", "D"]],
  ["END-04", "mechanic-planners", "endgame", 12, ["D"]],
  ["END-05", "map-session-planner", "endgame", 12, ["M"]],
  ["FILTER-01", "loot-filter-editor", "filters", 13, ["D"]],
  ["FILTER-02", "filter-templates", "filters", 13, ["D"]],
  ["FILTER-03", "filter-sync", "filters", 14, ["O"], true],
  ["SOCIAL-01", "meta-ladder", "community", 14, ["O", "P"]],
  ["SOCIAL-02", "build-community", "community", 14, [], true],
  ["SOCIAL-03", "guild-workspace", "community", 14, ["M"], true],
  ["AI-01", "game-assistant", "ai", 15, ["D", "P"]],
  ["AI-02", "integrated-recommendations", "ai", 15, ["D", "P"]],
  ["DESK-01", "desktop-companion", "desktop", 16, []],
];

export const TOOLS: readonly ToolDefinition[] = rows.map(
  ([id, slug, category, phase, dataKinds, requiresAuth = false]) => ({
    id,
    slug,
    category,
    titleKey: `tools.${id}.title`,
    descriptionKey: `tools.${id}.description`,
    status: "planned" as const,
    requiresAuth,
    phase,
    dataKinds,
  }),
);

export function getToolById(id: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

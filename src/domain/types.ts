/**
 * Shared domain contracts (see GEMINI.md §5 "Contratos de domínio").
 * Pure types: no React, no DB, no IO. Do not import framework code here.
 */

export type Locale = "en" | "pt-BR";

export type GameContext = {
  game: "poe2";
  realm: string;
  leagueId: string;
  patchId: string;
  locale: Locale;
};

export type SourceQuality = "verified" | "estimated" | "manual" | "demo";

export type SourceMeta = {
  sourceId: string;
  datasetVersion: string;
  /** ISO-8601 UTC */
  observedAt: string;
  /** ISO-8601 UTC */
  fetchedAt: string;
  quality: SourceQuality;
};

export type DataResult<T> =
  | { state: "fresh" | "stale"; data: T; meta: SourceMeta }
  | { state: "unavailable"; reason: string };

/** Monetary values travel as decimal strings. Never use float for currency. */
export interface Rate {
  baseId: string;
  quoteId: string;
  quotePerBase: string;
  volume?: string;
}

export interface EconomyProvider {
  getRates(ctx: GameContext): Promise<DataResult<Rate[]>>;
}

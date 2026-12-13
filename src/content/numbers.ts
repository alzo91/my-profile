/**
 * Language-neutral stats (03-architecture.md §4). Captions, units and context
 * live in `src/translations/sections/numbers.ts`, keyed by id.
 */

export type CountStatId =
  "mobileYears" | "storeApps" | "nativeIntegrations" | "cartItems";
export type BeforeAfterStatId = "reportTime";

export type NumberStat =
  /** Counts up from 0 to `value` once visible. */
  | { kind: "count"; id: CountStatId; value: number }
  /** "22 dias → 5 min": no count-up. */
  | { kind: "beforeAfter"; id: BeforeAfterStatId };

export const numbers: NumberStat[] = [
  { kind: "count", id: "mobileYears", value: 8 },
  { kind: "count", id: "storeApps", value: 5 },
  { kind: "count", id: "nativeIntegrations", value: 2 },
  { kind: "count", id: "cartItems", value: 10000 },
  { kind: "beforeAfter", id: "reportTime" },
];

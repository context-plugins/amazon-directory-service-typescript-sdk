import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Managed Microsoft AD is available in two editions: Standard and Enterprise. Enterprise is the
 * default.
 */
export const Edition = {
  Enterprise: "Enterprise",
  Standard: "Standard",
  Hybrid: "Hybrid",
} as const;
export type Edition = (typeof Edition)[keyof typeof Edition] | (string & {});

export const editionSchema: EnumSchema<Edition> = s.enumOf<Edition>(Edition);

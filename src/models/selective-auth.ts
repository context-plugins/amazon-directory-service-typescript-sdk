import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional parameter to enable selective authentication for the trust. */
export const SelectiveAuth = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type SelectiveAuth = (typeof SelectiveAuth)[keyof typeof SelectiveAuth] | (string & {});

export const selectiveAuthSchema: EnumSchema<SelectiveAuth> = s.enumOf<SelectiveAuth>(SelectiveAuth);

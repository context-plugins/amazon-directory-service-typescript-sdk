import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of selective authentication for the trust. */
export const SelectiveAuthTrust = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type SelectiveAuthTrust = (typeof SelectiveAuthTrust)[keyof typeof SelectiveAuthTrust] | (string & {});

export const selectiveAuthTrustSchema: EnumSchema<SelectiveAuthTrust> =
  s.enumOf<SelectiveAuthTrust>(SelectiveAuthTrust);

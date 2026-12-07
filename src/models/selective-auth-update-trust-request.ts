import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Updates selective authentication for the trust. */
export const SelectiveAuthUpdateTrustRequest = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type SelectiveAuthUpdateTrustRequest =
  | (typeof SelectiveAuthUpdateTrustRequest)[keyof typeof SelectiveAuthUpdateTrustRequest]
  | (string & {});

export const selectiveAuthUpdateTrustRequestSchema: EnumSchema<SelectiveAuthUpdateTrustRequest> =
  s.enumOf<SelectiveAuthUpdateTrustRequest>(SelectiveAuthUpdateTrustRequest);

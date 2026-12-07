import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trust relationship state. */
export const TrustState = {
  Creating: "Creating",
  Created: "Created",
  Verifying: "Verifying",
  VerifyFailed: "VerifyFailed",
  Verified: "Verified",
  Updating: "Updating",
  UpdateFailed: "UpdateFailed",
  Updated: "Updated",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Failed: "Failed",
} as const;
export type TrustState = (typeof TrustState)[keyof typeof TrustState] | (string & {});

export const trustStateSchema: EnumSchema<TrustState> = s.enumOf<TrustState>(TrustState);

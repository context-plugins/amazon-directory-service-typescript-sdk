import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyTrustResult = {
  /** The unique Trust ID of the trust relationship that was verified. */
  trustId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyTrustResultSchema: Schema<VerifyTrustResult> = s.object<VerifyTrustResult>(
  {
    trustId: s.optional(s.string()),
    _keysMap: {
      trustId: "TrustId",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyTrustRequest = {
  /** The unique Trust ID of the trust relationship to verify. */
  trustId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyTrustRequestSchema: Schema<VerifyTrustRequest> = s.object<VerifyTrustRequest>(
  {
    trustId: s.string(),
    _keysMap: {
      trustId: "TrustId",
    },
  },
  { additionalProperties: s.json() },
);

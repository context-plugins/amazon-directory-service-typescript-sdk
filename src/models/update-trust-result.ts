import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateTrustResult = {
  requestId?: string;
  /** Identifier of the trust relationship. */
  trustId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTrustResultSchema: Schema<UpdateTrustResult> = s.object<UpdateTrustResult>(
  {
    requestId: s.optional(s.string()),
    trustId: s.optional(s.string()),
    _keysMap: {
      requestId: "RequestId",
      trustId: "TrustId",
    },
  },
  { additionalProperties: s.json() },
);

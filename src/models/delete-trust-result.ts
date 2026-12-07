import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrustResult = {
  /** The Trust ID of the trust relationship that was deleted. */
  trustId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrustResultSchema: Schema<DeleteTrustResult> = s.object<DeleteTrustResult>(
  {
    trustId: s.optional(s.string()),
    _keysMap: {
      trustId: "TrustId",
    },
  },
  { additionalProperties: s.json() },
);

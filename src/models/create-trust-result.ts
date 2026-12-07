import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTrustResult = {
  /** A unique identifier for the trust relationship that was created. */
  trustId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrustResultSchema: Schema<CreateTrustResult> = s.object<CreateTrustResult>(
  {
    trustId: s.optional(s.string()),
    _keysMap: {
      trustId: "TrustId",
    },
  },
  { additionalProperties: s.json() },
);

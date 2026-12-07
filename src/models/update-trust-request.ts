import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  selectiveAuthUpdateTrustRequestSchema,
  type SelectiveAuthUpdateTrustRequest,
} from "./selective-auth-update-trust-request.js";

export type UpdateTrustRequest = {
  /** Identifier of the trust relationship. */
  trustId: string;
  /** Updates selective authentication for the trust. */
  selectiveAuth?: SelectiveAuthUpdateTrustRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTrustRequestSchema: Schema<UpdateTrustRequest> = s.object<UpdateTrustRequest>(
  {
    trustId: s.string(),
    selectiveAuth: s.optional(s.lazy(() => selectiveAuthUpdateTrustRequestSchema)),
    _keysMap: {
      trustId: "TrustId",
      selectiveAuth: "SelectiveAuth",
    },
  },
  { additionalProperties: s.json() },
);

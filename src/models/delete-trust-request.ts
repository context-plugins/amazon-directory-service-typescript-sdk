import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrustRequest = {
  /** The Trust ID of the trust relationship to be deleted. */
  trustId: string;
  /** Delete a conditional forwarder as part of a DeleteTrustRequest. */
  deleteAssociatedConditionalForwarder?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrustRequestSchema: Schema<DeleteTrustRequest> = s.object<DeleteTrustRequest>(
  {
    trustId: s.string(),
    deleteAssociatedConditionalForwarder: s.optional(s.boolean()),
    _keysMap: {
      trustId: "TrustId",
      deleteAssociatedConditionalForwarder: "DeleteAssociatedConditionalForwarder",
    },
  },
  { additionalProperties: s.json() },
);

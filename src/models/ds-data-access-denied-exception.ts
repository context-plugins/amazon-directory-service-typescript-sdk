import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonIamauthSchema, type ReasonIamauth } from "./reason-iamauth.js";

export type DsDataAccessDeniedException = {
  message?: string;
  /** Reason the request was unauthorized. */
  reason?: ReasonIamauth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dsDataAccessDeniedExceptionSchema: Schema<DsDataAccessDeniedException> =
  s.object<DsDataAccessDeniedException>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonIamauthSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );

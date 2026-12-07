import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthenticationFailedExceptionError = {
  /** The textual message for the exception. */
  message?: string;
  /** The identifier of the request that caused the exception. */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationFailedExceptionErrorSchema: Schema<AuthenticationFailedExceptionError> =
  s.object<AuthenticationFailedExceptionError>(
    {
      message: s.optional(s.string()),
      requestId: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        requestId: "RequestId",
      },
    },
    { additionalProperties: s.json() },
  );

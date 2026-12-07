import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type DirectoryUnavailableException = {
  message?: string;
  /** Reason the request failed for the specified directory. */
  reason?: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryUnavailableExceptionSchema: Schema<DirectoryUnavailableException> =
  s.object<DirectoryUnavailableException>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );

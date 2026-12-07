import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientException = {
  message?: string;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientExceptionSchema: Schema<ClientException> = s.object<ClientException>(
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

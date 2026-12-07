import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdAssessmentLimitExceededException = {
  message?: string;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adAssessmentLimitExceededExceptionSchema: Schema<AdAssessmentLimitExceededException> =
  s.object<AdAssessmentLimitExceededException>(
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

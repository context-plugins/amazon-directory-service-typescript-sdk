import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentValidation = {
  /** The category of the validation test. */
  category?: string;
  /** The name of the specific validation test performed within the category. */
  name?: string;
  /**
   * The result status of the validation test. Valid values include SUCCESS, FAILED, PENDING, and
   * IN_PROGRESS.
   */
  status?: string;
  /** A detailed status code providing additional information about the validation result. */
  statusCode?: string;
  /**
   * A human-readable description of the validation result, including any error details or
   * recommendations.
   */
  statusReason?: string;
  /** The date and time when the validation test was started. */
  startTime?: Date;
  /** The date and time when the validation test was completed or last updated. */
  lastUpdateDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentValidationSchema: Schema<AssessmentValidation> = s.object<AssessmentValidation>(
  {
    category: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    statusCode: s.optional(s.string()),
    statusReason: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    lastUpdateDateTime: s.optional(s.dateTime()),
    _keysMap: {
      category: "Category",
      name: "Name",
      status: "Status",
      statusCode: "StatusCode",
      statusReason: "StatusReason",
      startTime: "StartTime",
      lastUpdateDateTime: "LastUpdateDateTime",
    },
  },
  { additionalProperties: s.json() },
);

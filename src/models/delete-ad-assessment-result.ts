import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAdAssessmentResult = {
  /** The unique identifier of the deleted directory assessment. */
  assessmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAdAssessmentResultSchema: Schema<DeleteAdAssessmentResult> =
  s.object<DeleteAdAssessmentResult>(
    {
      assessmentId: s.optional(s.string()),
      _keysMap: {
        assessmentId: "AssessmentId",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAdAssessmentRequest = {
  /** The unique identifier of the directory assessment to delete. */
  assessmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAdAssessmentRequestSchema: Schema<DeleteAdAssessmentRequest> =
  s.object<DeleteAdAssessmentRequest>(
    {
      assessmentId: s.string(),
      _keysMap: {
        assessmentId: "AssessmentId",
      },
    },
    { additionalProperties: s.json() },
  );

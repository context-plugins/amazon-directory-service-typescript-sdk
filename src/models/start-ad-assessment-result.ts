import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAdAssessmentResult = {
  /**
   * The unique identifier of the newly started directory assessment. Use this identifier to monitor
   * assessment progress and retrieve results.
   */
  assessmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAdAssessmentResultSchema: Schema<StartAdAssessmentResult> =
  s.object<StartAdAssessmentResult>(
    {
      assessmentId: s.optional(s.string()),
      _keysMap: {
        assessmentId: "AssessmentId",
      },
    },
    { additionalProperties: s.json() },
  );

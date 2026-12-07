import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAdAssessmentRequest = {
  /** The identifier of the directory assessment to describe. */
  assessmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAdAssessmentRequestSchema: Schema<DescribeAdAssessmentRequest> =
  s.object<DescribeAdAssessmentRequest>(
    {
      assessmentId: s.string(),
      _keysMap: {
        assessmentId: "AssessmentId",
      },
    },
    { additionalProperties: s.json() },
  );

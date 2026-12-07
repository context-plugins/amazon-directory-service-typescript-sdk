import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentReportSchema, type AssessmentReport } from "./assessment-report.js";
import { assessmentSchema, type Assessment } from "./assessment.js";

export type DescribeAdAssessmentResult = {
  assessment?: Assessment;
  /**
   * A list of assessment reports containing validation results for each domain controller and test
   * category. Each report includes specific validation details and outcomes.
   */
  assessmentReports?: AssessmentReport[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAdAssessmentResultSchema: Schema<DescribeAdAssessmentResult> =
  s.object<DescribeAdAssessmentResult>(
    {
      assessment: s.optional(s.lazy(() => assessmentSchema)),
      assessmentReports: s.optional(s.array(s.lazy(() => assessmentReportSchema))),
      _keysMap: {
        assessment: "Assessment",
        assessmentReports: "AssessmentReports",
      },
    },
    { additionalProperties: s.json() },
  );

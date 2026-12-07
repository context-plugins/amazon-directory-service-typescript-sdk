import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentSummarySchema, type AssessmentSummary } from "./assessment-summary.js";

export type ListAdAssessmentsResult = {
  /**
   * A list of assessment summaries containing basic information about each directory assessment.
   */
  assessments?: AssessmentSummary[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent request to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAdAssessmentsResultSchema: Schema<ListAdAssessmentsResult> =
  s.object<ListAdAssessmentsResult>(
    {
      assessments: s.optional(s.array(s.lazy(() => assessmentSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        assessments: "Assessments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

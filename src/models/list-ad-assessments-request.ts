import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAdAssessmentsRequest = {
  /**
   * The identifier of the directory for which to list assessments. If not specified, all
   * assessments in your account are returned.
   */
  directoryId?: string;
  /**
   * The pagination token from a previous request to ListADAssessments. Pass null if this is the
   * first request.
   */
  nextToken?: string;
  /** The maximum number of assessment summaries to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAdAssessmentsRequestSchema: Schema<ListAdAssessmentsRequest> =
  s.object<ListAdAssessmentsRequest>(
    {
      directoryId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );

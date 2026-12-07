import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hybridUpdateActivitiesSchema, type HybridUpdateActivities } from "./hybrid-update-activities.js";

export type DescribeHybridAdUpdateResult = {
  updateActivities?: HybridUpdateActivities;
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent request to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHybridAdUpdateResultSchema: Schema<DescribeHybridAdUpdateResult> =
  s.object<DescribeHybridAdUpdateResult>(
    {
      updateActivities: s.optional(s.lazy(() => hybridUpdateActivitiesSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        updateActivities: "UpdateActivities",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

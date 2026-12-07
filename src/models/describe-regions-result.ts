import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionDescriptionSchema, type RegionDescription } from "./region-description.js";

export type DescribeRegionsResult = {
  /** List of Region information related to the directory for each replicated Region. */
  regionsDescription?: RegionDescription[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent call to DescribeRegions to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRegionsResultSchema: Schema<DescribeRegionsResult> = s.object<DescribeRegionsResult>(
  {
    regionsDescription: s.optional(s.array(s.lazy(() => regionDescriptionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      regionsDescription: "RegionsDescription",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);

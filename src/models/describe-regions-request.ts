import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRegionsRequest = {
  /** The identifier of the directory. */
  directoryId: string;
  /** The name of the Region. For example, us-east-1. */
  regionName?: string;
  /**
   * The DescribeRegionsResult.NextToken value from a previous call to DescribeRegions. Pass null if
   * this is the first call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRegionsRequestSchema: Schema<DescribeRegionsRequest> = s.object<DescribeRegionsRequest>(
  {
    directoryId: s.string(),
    regionName: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      regionName: "RegionName",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);

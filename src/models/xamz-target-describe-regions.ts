import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRegions = {
  DirectoryService20150416DescribeRegions: "DirectoryService_20150416.DescribeRegions",
} as const;
export type XAmzTargetDescribeRegions =
  | (typeof XAmzTargetDescribeRegions)[keyof typeof XAmzTargetDescribeRegions]
  | (string & {});

export const xAmzTargetDescribeRegionsSchema: EnumSchema<XAmzTargetDescribeRegions> =
  s.enumOf<XAmzTargetDescribeRegions>(XAmzTargetDescribeRegions);

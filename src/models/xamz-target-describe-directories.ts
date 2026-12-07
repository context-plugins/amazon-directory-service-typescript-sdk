import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDirectories = {
  DirectoryService20150416DescribeDirectories: "DirectoryService_20150416.DescribeDirectories",
} as const;
export type XAmzTargetDescribeDirectories =
  | (typeof XAmzTargetDescribeDirectories)[keyof typeof XAmzTargetDescribeDirectories]
  | (string & {});

export const xAmzTargetDescribeDirectoriesSchema: EnumSchema<XAmzTargetDescribeDirectories> =
  s.enumOf<XAmzTargetDescribeDirectories>(XAmzTargetDescribeDirectories);

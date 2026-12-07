import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSharedDirectories = {
  DirectoryService20150416DescribeSharedDirectories: "DirectoryService_20150416.DescribeSharedDirectories",
} as const;
export type XAmzTargetDescribeSharedDirectories =
  | (typeof XAmzTargetDescribeSharedDirectories)[keyof typeof XAmzTargetDescribeSharedDirectories]
  | (string & {});

export const xAmzTargetDescribeSharedDirectoriesSchema: EnumSchema<XAmzTargetDescribeSharedDirectories> =
  s.enumOf<XAmzTargetDescribeSharedDirectories>(XAmzTargetDescribeSharedDirectories);

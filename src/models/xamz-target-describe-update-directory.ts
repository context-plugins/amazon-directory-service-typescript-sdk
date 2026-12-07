import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeUpdateDirectory = {
  DirectoryService20150416DescribeUpdateDirectory: "DirectoryService_20150416.DescribeUpdateDirectory",
} as const;
export type XAmzTargetDescribeUpdateDirectory =
  | (typeof XAmzTargetDescribeUpdateDirectory)[keyof typeof XAmzTargetDescribeUpdateDirectory]
  | (string & {});

export const xAmzTargetDescribeUpdateDirectorySchema: EnumSchema<XAmzTargetDescribeUpdateDirectory> =
  s.enumOf<XAmzTargetDescribeUpdateDirectory>(XAmzTargetDescribeUpdateDirectory);

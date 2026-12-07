import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeHybridAdUpdate = {
  DirectoryService20150416DescribeHybridAdUpdate: "DirectoryService_20150416.DescribeHybridADUpdate",
} as const;
export type XAmzTargetDescribeHybridAdUpdate =
  | (typeof XAmzTargetDescribeHybridAdUpdate)[keyof typeof XAmzTargetDescribeHybridAdUpdate]
  | (string & {});

export const xAmzTargetDescribeHybridAdUpdateSchema: EnumSchema<XAmzTargetDescribeHybridAdUpdate> =
  s.enumOf<XAmzTargetDescribeHybridAdUpdate>(XAmzTargetDescribeHybridAdUpdate);

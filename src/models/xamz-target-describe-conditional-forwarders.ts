import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConditionalForwarders = {
  DirectoryService20150416DescribeConditionalForwarders:
    "DirectoryService_20150416.DescribeConditionalForwarders",
} as const;
export type XAmzTargetDescribeConditionalForwarders =
  | (typeof XAmzTargetDescribeConditionalForwarders)[keyof typeof XAmzTargetDescribeConditionalForwarders]
  | (string & {});

export const xAmzTargetDescribeConditionalForwardersSchema: EnumSchema<XAmzTargetDescribeConditionalForwarders> =
  s.enumOf<XAmzTargetDescribeConditionalForwarders>(XAmzTargetDescribeConditionalForwarders);

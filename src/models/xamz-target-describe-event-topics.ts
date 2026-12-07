import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventTopics = {
  DirectoryService20150416DescribeEventTopics: "DirectoryService_20150416.DescribeEventTopics",
} as const;
export type XAmzTargetDescribeEventTopics =
  | (typeof XAmzTargetDescribeEventTopics)[keyof typeof XAmzTargetDescribeEventTopics]
  | (string & {});

export const xAmzTargetDescribeEventTopicsSchema: EnumSchema<XAmzTargetDescribeEventTopics> =
  s.enumOf<XAmzTargetDescribeEventTopics>(XAmzTargetDescribeEventTopics);

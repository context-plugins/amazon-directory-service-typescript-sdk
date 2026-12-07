import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSnapshots = {
  DirectoryService20150416DescribeSnapshots: "DirectoryService_20150416.DescribeSnapshots",
} as const;
export type XAmzTargetDescribeSnapshots =
  | (typeof XAmzTargetDescribeSnapshots)[keyof typeof XAmzTargetDescribeSnapshots]
  | (string & {});

export const xAmzTargetDescribeSnapshotsSchema: EnumSchema<XAmzTargetDescribeSnapshots> =
  s.enumOf<XAmzTargetDescribeSnapshots>(XAmzTargetDescribeSnapshots);

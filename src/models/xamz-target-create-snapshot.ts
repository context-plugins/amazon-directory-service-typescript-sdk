import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateSnapshot = {
  DirectoryService20150416CreateSnapshot: "DirectoryService_20150416.CreateSnapshot",
} as const;
export type XAmzTargetCreateSnapshot =
  | (typeof XAmzTargetCreateSnapshot)[keyof typeof XAmzTargetCreateSnapshot]
  | (string & {});

export const xAmzTargetCreateSnapshotSchema: EnumSchema<XAmzTargetCreateSnapshot> =
  s.enumOf<XAmzTargetCreateSnapshot>(XAmzTargetCreateSnapshot);

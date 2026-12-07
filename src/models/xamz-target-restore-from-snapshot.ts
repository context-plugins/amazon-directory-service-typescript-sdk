import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRestoreFromSnapshot = {
  DirectoryService20150416RestoreFromSnapshot: "DirectoryService_20150416.RestoreFromSnapshot",
} as const;
export type XAmzTargetRestoreFromSnapshot =
  | (typeof XAmzTargetRestoreFromSnapshot)[keyof typeof XAmzTargetRestoreFromSnapshot]
  | (string & {});

export const xAmzTargetRestoreFromSnapshotSchema: EnumSchema<XAmzTargetRestoreFromSnapshot> =
  s.enumOf<XAmzTargetRestoreFromSnapshot>(XAmzTargetRestoreFromSnapshot);

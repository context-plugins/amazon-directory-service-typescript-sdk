import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSnapshot = {
  DirectoryService20150416DeleteSnapshot: "DirectoryService_20150416.DeleteSnapshot",
} as const;
export type XAmzTargetDeleteSnapshot =
  | (typeof XAmzTargetDeleteSnapshot)[keyof typeof XAmzTargetDeleteSnapshot]
  | (string & {});

export const xAmzTargetDeleteSnapshotSchema: EnumSchema<XAmzTargetDeleteSnapshot> =
  s.enumOf<XAmzTargetDeleteSnapshot>(XAmzTargetDeleteSnapshot);

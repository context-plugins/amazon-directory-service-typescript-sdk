import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSnapshotLimits = {
  DirectoryService20150416GetSnapshotLimits: "DirectoryService_20150416.GetSnapshotLimits",
} as const;
export type XAmzTargetGetSnapshotLimits =
  | (typeof XAmzTargetGetSnapshotLimits)[keyof typeof XAmzTargetGetSnapshotLimits]
  | (string & {});

export const xAmzTargetGetSnapshotLimitsSchema: EnumSchema<XAmzTargetGetSnapshotLimits> =
  s.enumOf<XAmzTargetGetSnapshotLimits>(XAmzTargetGetSnapshotLimits);

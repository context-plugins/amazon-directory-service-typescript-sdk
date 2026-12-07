import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDirectoryLimits = {
  DirectoryService20150416GetDirectoryLimits: "DirectoryService_20150416.GetDirectoryLimits",
} as const;
export type XAmzTargetGetDirectoryLimits =
  | (typeof XAmzTargetGetDirectoryLimits)[keyof typeof XAmzTargetGetDirectoryLimits]
  | (string & {});

export const xAmzTargetGetDirectoryLimitsSchema: EnumSchema<XAmzTargetGetDirectoryLimits> =
  s.enumOf<XAmzTargetGetDirectoryLimits>(XAmzTargetGetDirectoryLimits);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableRadius = {
  DirectoryService20150416DisableRadius: "DirectoryService_20150416.DisableRadius",
} as const;
export type XAmzTargetDisableRadius =
  | (typeof XAmzTargetDisableRadius)[keyof typeof XAmzTargetDisableRadius]
  | (string & {});

export const xAmzTargetDisableRadiusSchema: EnumSchema<XAmzTargetDisableRadius> =
  s.enumOf<XAmzTargetDisableRadius>(XAmzTargetDisableRadius);
